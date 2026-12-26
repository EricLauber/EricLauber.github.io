import { pageMetadata } from '@/lib/metadata'

// The Experience page is a client component (for the Overview/Detailed
// toggle), and client components can't export metadata, so it lives here.
export const metadata = pageMetadata({
  title: 'Experience',
  description:
    "Eric Lauber's career across manufacturing and fintech, from control systems engineering to leading a mobile engineering foundations team at Rocket.",
  path: '/experience',
})

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return children
}
