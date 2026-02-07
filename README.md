# Valentine's Proposal Website 💝

A beautiful, romantic React website to propose to your loved one with glassmorphic UI, premium animations, and video background.

## Features ✨

- **Glassmorphic UI** - Apple iOS 26 style design with frosted glass effects
- **Premium Animations** - Smooth, delightful animations using Framer Motion
- **Video Background** - Custom video of your loved one playing in the background
- **Interactive Elements** - Floating hearts, dynamic button effects
- **Responsive Design** - Works perfectly on all devices
- **Mouse-tracking Effects** - Animated gradient orbs that follow your cursor

## Setup Instructions 🚀

### 1. Install Dependencies

```bash
npm install
```

### 2. Add Your Video

Place your video file in the `public` folder and update the video source in `src/App.jsx`:

```jsx
<source src="/your-video-name.mp4" type="video/mp4" />
```

### 3. Customize the Name

The name "Insha" is already set in `src/App.jsx`. You can modify it directly or pass it as a prop.

### 4. Run the Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Project Structure 📁

```
├── src/
│   ├── components/
│   │   └── ValentineProposal.jsx    # Main proposal component
│   ├── App.jsx                       # Main app with video background
│   ├── main.jsx                      # React entry point
│   └── index.css                     # Global styles and animations
├── public/                           # Add your video here
├── index.html                        # HTML template
├── vite.config.js                    # Vite configuration
├── tailwind.config.js                # Tailwind CSS configuration
└── package.json                      # Dependencies
```

## Customization Tips 💡

### Colors

Edit the color classes in `ValentineProposal.jsx`:

- Change `from-pink-300 to-red-300` for different gradients
- Modify `bg-gradient-to-br from-slate-900` in `App.jsx` for background

### Animations

Framer Motion animations can be customized in:

- `containerVariants`, `itemVariants` in ValentineProposal.jsx
- Motion components in both App.jsx and ValentineProposal.jsx

### Text Messages

Update the romantic messages in `src/components/ValentineProposal.jsx`:

- Main question in the glass card
- Success message after "Yes!"
- Custom footer message

### Font & Typography

Tailwind CSS classes are used throughout. Common classes:

- `text-6xl` for size
- `font-bold` for weight
- `text-transparent bg-clip-text` for gradient text

## Build for Production 📦

```bash
npm run build
```

The optimized build will be in the `dist` folder. You can then deploy it to any hosting service (Vercel, Netlify, GitHub Pages, etc.).

## Deployment 🌐

### Option 1: Vercel (Easiest)

```bash
npm i -g vercel
vercel
```

### Option 2: Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [Netlify](https://netlify.com)

### Option 3: GitHub Pages

1. Add to `vite.config.js`:

```js
export default defineConfig({
  base: '/repository-name/',
  ...
})
```

2. Build and push to a GitHub repository

## Technologies Used 🛠️

- **React 18** - UI framework
- **Vite** - Fast build tool
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing

## Tips for Maximum Impact 💕

1. **Use a high-quality video** - Make sure the background video is clear and meaningful
2. **Send the link romantically** - Maybe through a special message or QR code
3. **Use a beautiful location** - If you're showing this in person, pick a romantic spot
4. **Add personal touches** - Customize messages and colors to match your relationship
5. **Test on mobile** - Ensure it looks good on the device you'll use

## License 📄

Feel free to use this for your proposal! Made with ❤️

---

**Good luck with your proposal! 💕✨**
