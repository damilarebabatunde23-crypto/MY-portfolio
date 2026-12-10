-- =============================================================================
-- PORTFOLIO INITIAL SEED DATA (Optional)
-- Run AFTER supabase/schema.sql to populate your database with your current
-- portfolio content so you can immediately view and edit it in admin.html.
-- =============================================================================

-- 1. Profile
insert into public.profile (
  id, name, title, description, location, email, whatsapp,
  github, linkedin, twitter, dribbble, instagram
) values (
  1,
  'Bamigbola Abdulmalik Opeyemi',
  'Full Stack & Mobile Developer',
  'Crafting exceptional digital experiences through elegant code and thoughtful design. Specializing in Flutter, React, and modern cloud technologies.',
  'Lagos, Nigeria',
  'alaoopeyemi740@gmail.com',
  '+2348121307658',
  'https://github.com/damilarebabatunde23-crypto',
  'https://www.linkedin.com/in/damilare-babatunde-654345373?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  'https://x.com/Alaoopeyem39075',
  'https://dribbble.com/damilare-babatunde',
  'https://instagram.com'
)
on conflict (id) do update set
  name = excluded.name,
  title = excluded.title,
  description = excluded.description,
  location = excluded.location,
  email = excluded.email,
  whatsapp = excluded.whatsapp,
  github = excluded.github,
  linkedin = excluded.linkedin,
  twitter = excluded.twitter,
  dribbble = excluded.dribbble,
  instagram = excluded.instagram;

-- 2. Projects
insert into public.projects (
  title, category, filter_tag, icon, color, description, full_description,
  tech, github_url, demo_url, store_url, sort_order, published
) values
(
  'FitTrack Pro', 'Mobile App', 'mobile', '📱', '#7c3aed',
  'A premium fitness tracking app built with Flutter.',
  'FitTrack Pro is a comprehensive fitness app with real-time workout logging, analytics, and AI-powered recommendations.',
  ARRAY['Flutter', 'Firebase', 'Dart', 'REST API'],
  'https://github.com', null, 'https://play.google.com', 1, true
),
(
  'ShopNest E-Commerce', 'Web App', 'web', '🛒', '#06b6d4',
  'Full-featured e-commerce platform with Django backend and React frontend.',
  'ShopNest features Django REST API, React frontend, Stripe payments, and real-time inventory management.',
  ARRAY['Django', 'React', 'PostgreSQL', 'Stripe'],
  'https://github.com', 'https://example.com', null, 2, true
),
(
  'API Gateway Service', 'Backend System', 'backend', '🔗', '#f59e0b',
  'High-performance API gateway built with Python handling 50k+ daily requests.',
  'A robust API gateway with JWT auth, rate limiting, logging, and Prometheus metrics.',
  ARRAY['Python', 'FastAPI', 'Redis', 'Docker'],
  'https://github.com', null, null, 3, true
);

-- 3. Mobile Apps
insert into public.mobile_apps (
  name, tag, emoji, color, description, features, app_store_url, play_store_url, sort_order, published
) values
(
  'FitTrack Pro', 'Health & Fitness', '💪',
  'linear-gradient(135deg, #4f46e5, #06b6d4)',
  'A premium fitness tracking app that helps you log workouts and track progress.',
  ARRAY['Real-time workout logging', 'AI-powered recommendations', 'Progress analytics', 'Social challenges'],
  'https://apps.apple.com', 'https://play.google.com', 1, true
);

-- 4. Skills
insert into public.skills (name, icon, color, category, sort_order) values
('Flutter', '🐦', '#54C5F8', 'mobile', 1),
('Django', '🎸', '#092E20', 'backend', 2),
('Python', '🐍', '#3776AB', 'backend', 3),
('JavaScript', '⚡', '#F7DF1E', 'frontend', 4),
('React', '⚛️', '#61DAFB', 'frontend', 5),
('Firebase', '🔥', '#FFCA28', 'cloud', 6),
('REST APIs', '🔌', '#6D28D9', 'backend', 7),
('PostgreSQL', '🐘', '#336791', 'database', 8),
('Git/GitHub', '🐙', '#f0f6fc', 'tools', 9),
('UI/UX Design', '🎨', '#FF4785', 'design', 10),
('Docker', '🐳', '#2496ED', 'devops', 11),
('TypeScript', '📘', '#3178C6', 'frontend', 12);

-- 5. Skill Bars
insert into public.skill_bars (label, pct, sort_order) values
('Flutter & Dart', 92, 1),
('Python & Django', 88, 2),
('JavaScript / React', 85, 3),
('REST API Design', 90, 4),
('PostgreSQL & Supabase', 82, 5),
('UI/UX Design', 78, 6);

-- 6. Services
insert into public.services (icon, title, description, features, sort_order) values
('📱', 'Mobile App Development', 'Cross-platform iOS & Android apps using Flutter.', ARRAY['Flutter / Dart', 'iOS & Android', 'Push Notifications', 'Offline Support'], 1),
('🌐', 'Web Development', 'Modern web applications using React and Django.', ARRAY['React / Next.js', 'SEO Optimized', 'Responsive Design', 'PWA Support'], 2),
('🔌', 'Backend API Development', 'Scalable REST APIs with Django REST Framework & Supabase.', ARRAY['Django REST Framework', 'JWT Authentication', 'Rate Limiting', 'API Documentation'], 3),
('🎨', 'UI/UX Design', 'Beautiful interface design with Figma.', ARRAY['Figma Design', 'Design Systems', 'Prototyping', 'User Research'], 4),
('🗄️', 'Database Design', 'Efficient PostgreSQL and Supabase architectures.', ARRAY['PostgreSQL', 'Supabase', 'Data Modeling', 'Query Optimization'], 5),
('💡', 'Software Consultation', 'Expert technical guidance on architecture.', ARRAY['Architecture Review', 'Code Audit', 'Tech Stack Advice', 'Roadmapping'], 6);

-- 7. Experiences (Timeline)
insert into public.experiences (period, role, organization, type, description, sort_order) values
('2023 – Present', 'Senior Full Stack Developer', 'TechVision Inc.', 'work', 'Leading development of a SaaS platform serving 100k+ users.', 1),
('2022 – 2023', 'Mobile App Developer', 'StartupLaunch Co.', 'work', 'Built and shipped 8 Flutter apps to the App Store and Play Store.', 2),
('2018 – 2022', 'BSc Computer Science', 'University of Technology', 'education', 'Graduated with First Class Honours. Specialized in Software Engineering.', 3),
('2023', 'Google Associate Cloud Engineer', 'Google Cloud', 'cert', 'Certified in cloud infrastructure and Kubernetes.', 4),
('2022', 'AWS Certified Developer', 'Amazon Web Services', 'cert', 'Certified in AWS core services and serverless architecture.', 5);

-- 8. Testimonials
insert into public.testimonials (name, company, emoji, text, stars, sort_order) values
('Sarah Johnson', 'CEO, StartupLaunch', '👩‍💼', 'Delivered our Flutter app in record time with stunning attention to detail. Truly a 10x developer.', 5, 1),
('Marcus Chen', 'CTO, TechVision Inc.', '👨‍💻', 'The Django backend handles our peak load of 50k concurrent users flawlessly.', 5, 2),
('Emily Rodriguez', 'Product Manager, FinApp', '👩‍🔬', 'Working together was a pleasure. A beautiful app our users absolutely love.', 5, 3);

-- 9. Resume Documents
insert into public.resume_docs (icon, title, subtitle, file_url, preview, download, sort_order) values
('📄', 'Curriculum Vitae', 'Updated 2025', null, true, true, 1),
('🏆', 'Google Cloud Certificate', 'Associate Cloud Engineer', null, true, true, 2),
('☁️', 'AWS Developer Certificate', 'AWS Certified Developer', null, true, true, 3),
('🎓', 'University Degree', 'BSc Computer Science', null, true, true, 4);
