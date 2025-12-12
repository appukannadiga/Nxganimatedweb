# NextGenX Interactive 3D Website

A stunning, fully animated 3D website built with Next.js, React Three Fiber, and Framer Motion.

## 🚀 Features

- **Interactive 3D Animations** - Particle effects, floating elements, and animated backgrounds
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Multiple Pages** - Home, YouTube, Instagram, Play Store, and Team pages
- **Glassmorphism UI** - Modern glass-effect design with neon accents
- **Scroll Animations** - Smooth scroll-triggered animations throughout
- **Social Integration** - Direct links to YouTube, Instagram, and Play Store

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **3D Graphics**: React Three Fiber + Three.js
- **Animations**: Framer Motion + GSAP
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd c:\Users\appum\Downloads\3dwebb
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

## 📁 Project Structure

```
3dwebb/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Home page
│   ├── youtube/page.tsx     # YouTube section
│   ├── instagram/page.tsx   # Instagram section
│   ├── playstore/page.tsx   # Play Store section
│   ├── team/page.tsx        # Team page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── Navigation.tsx       # Navigation bar
│   ├── Footer.tsx           # Footer
│   ├── AnimatedSection.tsx  # Scroll animation wrapper
│   ├── TeamMemberCard.tsx   # Team member card
│   └── 3d/                  # 3D components
│       ├── HeroScene.tsx    # Main 3D scene
│       ├── ParticleField.tsx # Particle system
│       └── AnimatedImage.tsx # 3D image animator
├── lib/                     # Utilities
│   ├── constants.ts         # Site constants & links
│   └── animations.ts        # Animation configurations
└── public/                  # Static assets
    └── images/              # Image directory
```

## 🎨 Customization

### Adding Your Images

To add custom images for each page:

1. Place your images in the `public/images/` directory
2. Update the image paths in `lib/constants.ts`:

```typescript
export const PAGE_IMAGES = {
  home: '/images/your-home-image.jpg',
  youtube: '/images/your-youtube-image.jpg',
  instagram: '/images/your-instagram-image.jpg',
  playstore: '/images/your-playstore-image.jpg',
  team: '/images/your-team-image.jpg',
};
```

3. Add team member photos in `public/images/team/`

### Updating Links

All social media links and team information are in `lib/constants.ts`:

```typescript
export const SOCIAL_LINKS = {
  youtube: 'YOUR_YOUTUBE_LINK',
  instagram: 'YOUR_INSTAGRAM_LINK',
  playstore: 'YOUR_PLAYSTORE_LINK',
};

export const TEAM_MEMBERS = [
  {
    name: 'Member Name',
    role: 'Role',
    instagram: 'INSTAGRAM_LINK',
    image: '/images/team/member.jpg',
  },
];
```

### Customizing Colors

Edit the color scheme in `tailwind.config.js` and `app/globals.css`:

```css
:root {
  --primary: #0ea5e9;
  --neon-blue: #00f0ff;
  --neon-purple: #b400ff;
  /* Add your custom colors */
}
```

## 🌐 Pages

- **Home** (`/`) - Hero section with 3D background, about section, mission statement
- **YouTube** (`/youtube`) - Channel showcase with embedded content
- **Instagram** (`/instagram`) - Profile preview and feed
- **Play Store** (`/playstore`) - App features and download links
- **Team** (`/team`) - Team member profiles with Instagram links

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy with one click

## 📝 Next Steps

1. **Add Your Images**: Replace placeholder images with your actual photos
2. **Customize Content**: Update text and descriptions in each page
3. **Test on Devices**: Check responsiveness on different screen sizes
4. **Optimize Performance**: Add image optimization and lazy loading
5. **Deploy**: Host on Vercel, Netlify, or your preferred platform

## 🎯 Features to Add (Optional)

- [ ] Blog section
- [ ] Contact form
- [ ] Newsletter signup
- [ ] Dark/Light mode toggle
- [ ] More 3D models and animations
- [ ] Analytics integration
- [ ] SEO optimization

## 📄 License

© 2024 NextGenX. All rights reserved.

## 🤝 Team

- **Manvanth Gowda M** - Co-Founder & Developer
- **Mithun Gowda B** - Co-Founder & Developer

---

Built with ❤️ by the NextGenX Team
