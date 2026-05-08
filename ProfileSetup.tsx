@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", sans-serif;

  --color-brand-sidebar: #0f172a;
  --color-brand-primary: #2563eb;
  --color-brand-accent: #6366f1;
  --color-brand-bg: #f8fafc;
}

@layer base {
  body {
    @apply bg-slate-50 text-slate-900 font-sans antialiased text-sm;
  }
  h1, h2, h3, h4 {
    @apply font-display tracking-tight text-slate-800;
  }
  
  /* High Density specifically uses smaller labels */
  .label-tight {
    @apply text-[10px] uppercase tracking-wider text-slate-500 font-bold;
  }
}

.exam-gradient {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  @apply bg-transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  @apply bg-slate-200 rounded-full hover:bg-slate-300;
}

