import {Router} from 'express';
import { supabase, adminAuthorized } from '../lib/supabase.js';
const router=Router();
const catalog=[
['uPVC Lift and Slide Doors','uPVC Doors','Large-format doors with a lift-assisted sliding action, designed for wide openings and smooth indoor-outdoor access.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
['uPVC HD Patio Doors','uPVC Doors','Patio door solutions designed to connect interior spaces with balconies, patios and gardens.','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'],
['uPVC French Doors','uPVC Doors','Classic glazed door styling for bright, welcoming entrances and outdoor connections.','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'],
['uPVC Sliding Doors','uPVC Doors','Space-conscious sliding door designs for homes and contemporary spaces.','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'],
['uPVC Slide and Fold Doors','uPVC Doors','Folding panels help open up wider spaces and create a flexible transition outdoors.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
['uPVC Casement Doors','uPVC Doors','Hinged door systems with a clean profile and practical everyday operation.','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'],
['AISerene Acoustic Windows','uPVC Windows','A specialised window solution positioned for quieter indoor environments and acoustic comfort.','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'],
['uPVC Louver Windows','uPVC Windows','Louvered window styling that supports controlled ventilation and a distinctive look.','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'],
['uPVC Arch Windows','uPVC Windows','Architectural arched window shapes that add character to façades and interiors.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
['uPVC Casement Windows','uPVC Windows','Side-hinged windows designed for ventilation, clear views and a simple profile.','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'],
['uPVC Fixed Windows','uPVC Windows','Fixed glazed panels that bring daylight and views into a room.','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'],
['uPVC Glass-to-Glass Joint Windows','uPVC Windows','Corner glazing concepts that minimise visual interruption between glass panels.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
['uPVC Tilt and Turn Windows','uPVC Windows','Dual-mode window operation offering tilt ventilation and inward opening access.','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'],
['uPVC French Windows','uPVC Windows','French-style window designs for bright rooms and classic architectural settings.','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'],
['uPVC Top Hung Windows','uPVC Windows','Top-hinged windows that open outward to provide ventilation while helping shield the opening.','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'],
['uPVC Sliding Windows','uPVC Windows','Horizontally sliding sashes offer convenient operation and space-saving functionality.','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'],
['uPVC Twin Sash Windows','uPVC Windows','A twin-sash configuration for flexible opening and ventilation choices.','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Low Threshold Casement Doors','Aluminium Doors','A low-threshold door concept designed for convenient transitions and contemporary spaces.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Defender Sliders','Aluminium Doors','Sliding door solutions with a focus on robust framing and secure everyday use.','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Slim Sliding Doors','Aluminium Doors','Slim-profile sliding doors that maximise glazed views and create a minimal architectural appearance.','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'],
['Aluminium French Doors','Aluminium Doors','French-inspired aluminium doors for elegant openings and natural light.','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Sliding Doors','Aluminium Doors','Durable sliding door systems suited to modern residential and commercial projects.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Casement Doors','Aluminium Doors','Hinged aluminium doors combining a clean frame with practical access.','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Slide and Fold Doors','Aluminium Doors','Multi-panel folding door systems that help create wide, flexible openings.','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Monorail Sliding Doors','Aluminium Doors','A monorail sliding system designed for a streamlined threshold and contemporary look.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Arch Windows','Aluminium Windows','Custom architectural arch profiles for distinctive elevations.','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'],
['Sliding Windows with Integrated Glass Railing','Aluminium Windows','A combined glazing and railing concept for balconies and elevated openings.','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'],
['Movable Aluminium Louvers','Aluminium Windows','Adjustable aluminium louver systems for shading, airflow and façade design.','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'],
['Movable Glass Louvers','Aluminium Windows','Adjustable glass louver panels for light and ventilation control.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
['AIS Regal Neo','Aluminium Windows','A contemporary aluminium window range for modern architectural applications.','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Glass-to-Glass Joint Windows','Aluminium Windows','Corner glazing options designed for broad views and a minimal visual break.','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'],
['Aluminium French Windows','Aluminium Windows','French-style aluminium window systems for classic proportions and modern performance.','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Top Hung Windows','Aluminium Windows','Top-hinged aluminium windows designed for ventilation and weather-aware openings.','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Fixed Windows','Aluminium Windows','Fixed aluminium-framed glazing for natural light and uninterrupted views.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Sliding Windows','Aluminium Windows','Sliding aluminium windows offering a neat profile and easy operation.','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'],
['Aluminium Casement Windows','Aluminium Windows','Hinged aluminium windows designed to bring fresh air and daylight indoors.','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'],
['Boutique Facade Systems','Facade','Architectural façade solutions for modern building exteriors and commercial spaces.','https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85'],
['Frameless Shower Enclosures','Shower Enclosures','Frameless glass shower enclosure configurations for clean, open bathroom spaces.','https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=85'],
['Glass Solutions','Glass Solutions','Glass options for acoustic comfort, privacy, safety, thermal performance and weather protection.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
['Modular Kitchens','Modular Kitchens','Custom kitchen layouts with organised storage, practical work zones and a coordinated finish palette.','https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85'],
['Wardrobes & Storage','Wardrobes & Storage','Made-to-measure wardrobe and storage solutions with flexible internal organisation.','https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85'],
['TV Unit & Loft Covering','Living Room Interiors','Integrated entertainment units and loft storage designed to keep living spaces organised.','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'],
['Pooja Room & Doors','Doors & Pooja Rooms','Custom pooja units and door solutions with thoughtful detailing for a dedicated home space.','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'],
['Bathroom Doors','Bathroom Interiors','Practical bathroom door choices selected for privacy, maintenance and the room design.','https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=85']
];

const toClient = row => ({ ...row, _id: row.id, sourceUrl: row.source_url, createdAt: row.created_at, updatedAt: row.updated_at });
const toDatabase = body => ({
  name: body.name, slug: body.slug || body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), category: body.category, description: body.description,
  image: body.image || '', video_url: body.video_url || '', before_image: body.before_image || '', after_image: body.after_image || '', gallery: body.gallery || [], features: body.features || [],
  specifications: body.specifications || {}, source_url: body.sourceUrl || '',
  featured: Boolean(body.featured), updated_at: new Date().toISOString()
});
router.get('/', async (req, res, next) => {
  try {
    let query = supabase.from('products').select('*').order('featured', { ascending: false }).order('created_at', { ascending: false });
    if (req.query.category) query = query.eq('category', req.query.category);
    let { data, error } = await query;
    if (error) throw error;
    if ((!data || !data.length) && !req.query.category) {
      const seedRows = catalog.map(([name, category, description, image]) => ({
        name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        category, description, image, source_url: 'https://www.aiswindows.com/solutions', featured: false
      }));
      const seeded = await supabase.from('products').insert(seedRows).select('*');
      if (seeded.error) throw seeded.error;
      data = seeded.data;
    }
    res.json((data || []).map(toClient));
  } catch (e) { next(e); }
});
router.post('/', async (req, res, next) => {
  try {
    if (!(await adminAuthorized(req))) return res.status(401).json({ message: 'Admin authentication required' });
    const payload = toDatabase(req.body);
    payload.slug = req.body.slug || payload.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const { data, error } = await supabase.from('products').insert(payload).select('*').single();
    if (error) throw error;
    res.status(201).json(toClient(data));
  } catch (e) { next(e); }
});
router.put('/:id', async (req, res, next) => {
  try {
    if (!process.env.ADMIN_API_KEY || req.header('x-admin-key') !== process.env.ADMIN_API_KEY) return res.status(401).json({ message: 'Admin authentication required' });
    const { data, error } = await supabase.from('products').update(toDatabase(req.body)).eq('id', req.params.id).select('*').maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: 'Product not found' });
    res.json(toClient(data));
  } catch (e) { next(e); }
});
router.delete('/:id', async (req, res, next) => {
  try {
    if (!process.env.ADMIN_API_KEY || req.header('x-admin-key') !== process.env.ADMIN_API_KEY) return res.status(401).json({ message: 'Admin authentication required' });
    const { data, error } = await supabase.from('products').delete().eq('id', req.params.id).select('id').maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (e) { next(e); }
});
export default router;
