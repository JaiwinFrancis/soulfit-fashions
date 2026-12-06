-- ============================================================
-- SOULFIT FASHIONS - 10 WOMEN'S DRESS CATEGORIES & INITIAL SEED
-- ============================================================

INSERT INTO categories (name, slug, description, image_url, sort_order, is_active)
VALUES
  ('Sarees', 'sarees', 'Timeless weaves from luxurious Banarasi silks to breezy daily chiffons.', 'https://images.unsplash.com/photo-1610030469668-9655ecdd3203?q=80&w=800&auto=format&fit=crop', 1, true),
  ('Kurtis & Kurtas', 'kurtis', 'Chic and versatile everyday and festive silhouettes with exquisite detailing.', 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop', 2, true),
  ('Salwar Suits & Sets', 'salwar-suits', 'Graceful ethnic suit sets curated for regal celebrations and daily comfort.', 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop', 3, true),
  ('Western Wear', 'western-wear', 'Modern contemporary dresses curated for party nights and casual elegance.', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop', 4, true),
  ('Lehengas', 'lehengas', 'Royal flair and heavy zari embroideries for weddings and festive grandeur.', 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop', 5, true),
  ('Co-ord Sets', 'co-ord-sets', 'Effortlessly matched matching sets fusing comfort with high fashion.', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop', 6, true),
  ('Tops & Tunics', 'tops-tunics', 'Statement tops and flowy tunics for effortless modern styling.', 'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?q=80&w=800&auto=format&fit=crop', 7, true),
  ('Bottom Wear', 'bottom-wear', 'Tailored trousers, palazzos, skirts, and leggings crafted for ultimate comfort.', 'https://images.unsplash.com/photo-1551803091-e20673f15770?q=80&w=800&auto=format&fit=crop', 8, true),
  ('Nightwear & Loungewear', 'nightwear', 'Silky soft loungewear and night suits for serene comfort and relaxation.', 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=800&auto=format&fit=crop', 9, true),
  ('Dupattas & Accessories', 'accessories', 'Bespoke dupattas, regal stoles, and fine jewelry to complete your ensemble.', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop', 10, true)
ON CONFLICT (slug) DO UPDATE
SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  image_url = EXCLUDED.image_url,
  sort_order = EXCLUDED.sort_order,
  is_active = EXCLUDED.is_active;
