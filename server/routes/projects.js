import { Router } from 'express';
import { supabase, adminAuthorized } from '../lib/supabase.js';
const router = Router();
const toClient = row => ({...row,_id:row.id,sourceUrl:row.source_url,createdAt:row.created_at,updatedAt:row.updated_at});
const toDatabase = body => {
  const name=String(body?.name||'').trim();
  if(!name) { const error=new Error('Project name is required.'); error.status=400; throw error; }
  return {
    name, slug:String(body.slug||name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')),
    category:String(body.category||'Other'), description:String(body.description||''),
    image:String(body.image||''), video_url:String(body.video_url||''),
    before_image:String(body.before_image||''), after_image:String(body.after_image||''),
    gallery:Array.isArray(body.gallery)?body.gallery:[], features:Array.isArray(body.features)?body.features:[],
    specifications:body.specifications&&typeof body.specifications==='object'?body.specifications:{},
    source_url:String(body.sourceUrl||''), featured:Boolean(body.featured), updated_at:new Date().toISOString()
  };
};
router.get('/', async (req,res,next)=>{
  try {
    let query=supabase.from('products').select('*').order('featured',{ascending:false}).order('created_at',{ascending:false});
    if(req.query.category) query=query.eq('category',req.query.category);
    const {data,error}=await query; if(error) throw error;
    res.json((data||[]).map(toClient));
  } catch(e){next(e)}
});
router.post('/',async(req,res,next)=>{
  try {
    if(!(await adminAuthorized(req))) return res.status(401).json({message:'Admin authentication required.'});
    const {data,error}=await supabase.from('products').insert(toDatabase(req.body||{})).select('*').single();
    if(error) throw error; res.status(201).json(toClient(data));
  } catch(e){next(e)}
});
router.put('/:id',async(req,res,next)=>{
  try {
    if(!(await adminAuthorized(req))) return res.status(401).json({message:'Admin authentication required.'});
    const {data,error}=await supabase.from('products').update(toDatabase(req.body||{})).eq('id',req.params.id).select('*').maybeSingle();
    if(error) throw error; if(!data) return res.status(404).json({message:'Project not found.'});
    res.json(toClient(data));
  } catch(e){next(e)}
});
router.delete('/:id',async(req,res,next)=>{
  try {
    if(!(await adminAuthorized(req))) return res.status(401).json({message:'Admin authentication required.'});
    const {data,error}=await supabase.from('products').delete().eq('id',req.params.id).select('id').maybeSingle();
    if(error) throw error; if(!data) return res.status(404).json({message:'Project not found.'});
    res.json({message:'Project deleted.'});
  } catch(e){next(e)}
});
export default router;
