import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import jwksClient from 'jwks-rsa'

const client = jwksClient({
  jwksUri: process.env.B2C_JWKS_ENDPOINT || 'https://yourtenant.b2clogin.com/yourtenant.onmicrosoft.com/discovery/v2.0/keys?p=B2C_1_signupsignin'
})

function getKey(header: jwt.JwtHeader, callback: jwt.SigningKeyCallback) {
  client.getSigningKey(header.kid as string, (err, key) => {
    const signingKey = (key && 'getPublicKey' in key) ? (key.getPublicKey() as string) : undefined
    callback(err as any, signingKey)
  })
}

export function requireJwt(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ error: 'missing_token' })
  const token = auth.substring('Bearer '.length)
  const issuer = process.env.B2C_ISSUER || 'https://yourtenant.b2clogin.com/yourtenant.onmicrosoft.com/v2.0/'
  const audience = process.env.B2C_CLIENT_ID || 'YOUR_B2C_CLIENT_ID'
  jwt.verify(token, getKey, { algorithms: ['RS256'], issuer, audience }, (err) => {
    if (err) return res.status(401).json({ error: 'invalid_token' })
    next()
  })
}


