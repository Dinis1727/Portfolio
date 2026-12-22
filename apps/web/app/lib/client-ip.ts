import { BlockList, isIP } from 'node:net'

// Published at https://www.cloudflare.com/ips/
const CLOUDFLARE_RANGES = [
  '173.245.48.0/20',
  '103.21.244.0/22',
  '103.22.200.0/22',
  '103.31.4.0/22',
  '141.101.64.0/18',
  '108.162.192.0/18',
  '190.93.240.0/20',
  '188.114.96.0/20',
  '197.234.240.0/22',
  '198.41.128.0/17',
  '162.158.0.0/15',
  '104.16.0.0/13',
  '104.24.0.0/14',
  '172.64.0.0/13',
  '131.0.72.0/22',
  '2400:cb00::/32',
  '2606:4700::/32',
  '2803:f800::/32',
  '2405:b500::/32',
  '2405:8100::/32',
  '2a06:98c0::/29',
  '2c0f:f248::/32',
]

const cloudflare = new BlockList()
for (const range of CLOUDFLARE_RANGES) {
  const [address, prefix] = range.split('/')
  cloudflare.addSubnet(address, Number(prefix), isIP(address) === 6 ? 'ipv6' : 'ipv4')
}

/**
 * The visitor's address. Vercel sets x-forwarded-for to whoever connected to it, which
 * is Cloudflare when its proxy is on. Only then is cf-connecting-ip trusted: a client
 * that reaches Vercel directly could put anything in that header.
 */
export function clientIp(headers: Headers) {
  const peer = headers.get('x-forwarded-for')?.split(',')[0].trim() ?? ''
  const version = isIP(peer)
  if (!version) return 'unknown'

  const visitor = headers.get('cf-connecting-ip')?.trim() ?? ''
  const viaCloudflare = cloudflare.check(peer, version === 6 ? 'ipv6' : 'ipv4')
  return viaCloudflare && isIP(visitor) ? visitor : peer
}
