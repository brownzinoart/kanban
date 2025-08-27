# Kanban Board - Standalone

A beautiful, interactive drag-and-drop Kanban board built with Next.js, React, and TypeScript.

## Features

- **Drag & Drop**: Smooth project movement between columns using @dnd-kit
- **Real-time Updates**: Inline editing of project titles and progress
- **Beautiful Design**: Modern glassmorphism-inspired UI with smooth animations  
- **Responsive**: Works perfectly on desktop and mobile devices
- **TypeScript**: Fully typed for better development experience

## Project Structure

```
kanban-standalone/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with fonts and toast
│   ├── page.tsx           # Main kanban page
│   └── globals.css        # Global styles and Tailwind
├── components/
│   ├── features/kanban/   # Kanban-specific components
│   │   ├── KanbanBoard.tsx    # Main board with drag/drop
│   │   ├── KanbanColumn.tsx   # Individual status columns
│   │   ├── ProjectCard.tsx    # Draggable project cards
│   │   ├── ProjectActions.tsx # Dropdown menu actions
│   │   └── QuickAddProject.tsx # Add new project form
│   └── ui/                # Reusable UI components
│       ├── InlineEdit.tsx     # Click-to-edit text
│       └── ProgressSlider.tsx # Interactive progress bar
├── lib/utils/
│   └── cn.ts              # Tailwind utility function
└── types/
    └── index.ts           # TypeScript type definitions
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to [http://localhost:8000](http://localhost:8000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build  
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- **Next.js 15** - React framework with App Router
- **React 19** - UI library with latest features
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first styling
- **@dnd-kit** - Modern drag and drop library
- **Radix UI** - Accessible UI primitives
- **Lucide React** - Beautiful icon library
- **React Hot Toast** - Toast notifications

## Kanban Columns

The board includes four status columns:

1. **Not Started** - Projects that haven't begun
2. **In Progress** - Active projects being worked on
3. **On Hold** - Projects temporarily paused  
4. **Completed** - Finished projects

## Features in Detail

### Drag & Drop
- Smooth animations during drag operations
- Visual feedback with hover states
- Collision detection for accurate drops

### Project Management
- Inline editing of project titles
- Interactive progress sliders
- Project descriptions and activity counts
- Quick add new projects to any column

### UI/UX
- Modern glassmorphism design
- Responsive grid layouts
- Smooth micro-interactions
- Accessible keyboard navigation
- Toast notifications for user feedback

## Customization

The design system uses CSS custom properties and Tailwind classes. Key customization points:

- **Colors**: Modify `tailwind.config.ts` for brand colors
- **Animations**: Adjust in `globals.css` utility classes  
- **Layout**: Update grid columns in `KanbanBoard.tsx`
- **Status Types**: Modify project status enum in `types/index.ts`

## License

This project is open source and available under the MIT License.