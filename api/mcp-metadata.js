import {resourceMetadata} from '../server/mcp-oauth.mjs';
export default function handler(req,res){res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'GET required'})}return res.status(200).json(resourceMetadata())}
