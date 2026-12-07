// Fetches a user-supplied public web page while blocking internal/private addresses (SSRF).
import http from 'node:http';
import https from 'node:https';
import dns from 'node:dns';
import net from 'node:net';

const blocked = new net.BlockList();
[['0.0.0.0',8],['10.0.0.0',8],['100.64.0.0',10],['127.0.0.0',8],['169.254.0.0',16],['172.16.0.0',12],
 ['192.0.0.0',24],['192.168.0.0',16],['198.18.0.0',15],['224.0.0.0',3]].forEach(([a,p]) => blocked.addSubnet(a,p,'ipv4'));
// IPv6: only global unicast is allowed; these ranges inside it can wrap private IPv4.
const global6 = new net.BlockList();
global6.addSubnet('2000::',3,'ipv6');
blocked.addSubnet('2002::',16,'ipv6');
blocked.addSubnet('2001::',32,'ipv6');

function isPublic(ip) {
  if (net.isIPv4(ip)) return !blocked.check(ip,'ipv4');
  return global6.check(ip,'ipv6') && !blocked.check(ip,'ipv6');
}

// Validates the address actually used for the connection, so DNS rebinding cannot slip through.
function lookup(host, opts, cb) {
  dns.lookup(host, { ...opts, all: true }, (err, list) => {
    if (err) return cb(err);
    if (!list.length || list.some(a => !isPublic(a.address))) return cb(new Error('Address not allowed'));
    opts.all ? cb(null, list) : cb(null, list[0].address, list[0].family);
  });
}

export function safeFetch(raw, hops = 3) {
  return new Promise((resolve, reject) => {
    const u = new URL(raw);
    const host = u.hostname.replace(/^\[|\]$/g, '');
    if (!['http:','https:'].includes(u.protocol) || u.port || u.username) return reject(new Error('URL not allowed'));
    if (net.isIP(host) && !isPublic(host)) return reject(new Error('Address not allowed'));
    const req = (u.protocol === 'https:' ? https : http).get(u, { lookup, headers: { 'user-agent': 'AdSetuBot/1.0', accept: 'text/html' } }, res => {
      const { statusCode: s, headers } = res;
      if (s >= 300 && s < 400 && headers.location) {
        res.resume(); clearTimeout(timer);
        if (!hops) return reject(new Error('Too many redirects'));
        return resolve(safeFetch(new URL(headers.location, u).href, hops - 1));
      }
      if (s !== 200) { res.resume(); clearTimeout(timer); return reject(new Error('Page returned ' + s)); }
      let body = '';
      res.setEncoding('utf8');
      const done = () => { clearTimeout(timer); resolve(body); };
      res.on('data', c => { body += c; if (body.length > 500000) { done(); req.destroy(); } });
      res.on('end', done);
    });
    const timer = setTimeout(() => req.destroy(new Error('Timed out')), 8000);
    req.on('error', e => { clearTimeout(timer); reject(e); });
  });
}
