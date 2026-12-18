import "@testing-library/jest-dom";
import { vi } from "vitest";

interface MockControllerField {
  onChange: (...args: unknown[]) => void;
  onBlur: () => void;
  value: string;
}

type MotionMockProps = { children?: React.ReactNode } & Record<string, unknown>;

// Mock Next.js router
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

// Mock next/image
vi.mock("next/image", () => ({
  default: ({ src, alt, ...props }: { src: string; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element -- test mock for next/image in jsdom
    <img src={src} alt={alt} {...props} />
  ),
}));

// Mock react-hook-form
vi.mock("react-hook-form", () => ({
  useForm: () => ({
    register: vi.fn(),
    handleSubmit: vi.fn((fn) => fn),
    formState: { errors: {} },
    reset: vi.fn(),
    watch: vi.fn(),
    setValue: vi.fn(),
    getValues: vi.fn(),
  }),
  Controller: ({ children }: { children: (field: { field: MockControllerField }) => React.ReactNode }) => (
    <>{children({ field: { onChange: vi.fn(), onBlur: vi.fn(), value: "" } })}</>
  ),
}));

// Mock @hookform/resolvers/zod
vi.mock("@hookform/resolvers/zod", () => ({
  zodResolver: vi.fn(() => (values: unknown) => ({ values, errors: {} })),
}));

// Mock lucide-react icons
vi.mock("lucide-react", () => {
  const icons = [
    "Mail",
    "Phone",
    "MapPin",
    "MessageSquare",
    "ArrowRight",
    "CheckCircle",
    "AlertCircle",
    "Loader2",
    "X",
    "ChevronDown",
    "ChevronUp",
    "Heart",
    "Truck",
    "Globe",
    "Shield",
    "Star",
    "Zap",
    "Settings",
    "User",
    "Menu",
    "Sun",
    "Moon",
  ];
  const mockIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} data-testid="icon" />
  );
  return icons.reduce(
    (acc, name) => ({
      ...acc,
      [name]: mockIcon,
    }),
    {} as Record<string, React.FC<React.SVGProps<SVGSVGElement>>>
  );
});

// Mock @react-three/fiber
vi.mock("@react-three/fiber", () => ({
  Canvas: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="canvas">{children}</div>
  ),
  useFrame: vi.fn(),
  useThree: () => ({
    camera: { position: { set: vi.fn() } },
    gl: { setPixelRatio: vi.fn() },
  }),
}));

// Mock @react-three/drei
vi.mock("@react-three/drei", () => ({
  OrbitControls: () => null,
  Stars: () => null,
}));

// Mock three
vi.mock("three", () => ({
  Color: vi.fn().mockImplementation((color) => ({ color })),
  BoxGeometry: vi.fn(),
  CylinderGeometry: vi.fn(),
  SphereGeometry: vi.fn(),
  CircleGeometry: vi.fn(),
  Mesh: vi.fn(),
  Group: vi.fn(),
  Points: vi.fn(),
  BufferGeometry: vi.fn(),
  BufferAttribute: vi.fn(),
  PointsMaterial: vi.fn(),
  MeshStandardMaterial: vi.fn(),
  MeshBasicMaterial: vi.fn(),
  AmbientLight: vi.fn(),
  DirectionalLight: vi.fn(),
  Fog: vi.fn(),
  Vector3: vi.fn(),
}));

// Mock motion (Framer Motion)
vi.mock("motion/react", () => ({
  motion: {
    div: ({ children, ...props }: MotionMockProps) => (
      <div {...(props as React.HTMLAttributes<HTMLDivElement>)}>{children}</div>
    ),
    section: ({ children, ...props }: MotionMockProps) => (
      <section {...(props as React.HTMLAttributes<HTMLElement>)}>{children}</section>
    ),
    span: ({ children, ...props }: MotionMockProps) => (
      <span {...(props as React.HTMLAttributes<HTMLSpanElement>)}>{children}</span>
    ),
    button: ({ children, ...props }: MotionMockProps) => (
      <button {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{children}</button>
    ),
  },
}));

// Mock gsap
vi.mock("gsap", () => ({
  gsap: {
    to: vi.fn(),
    from: vi.fn(),
    timeline: vi.fn(() => ({
      to: vi.fn().mockReturnThis(),
      from: vi.fn().mockReturnThis(),
    })),
  },
  ScrollTrigger: {
    create: vi.fn(),
    refresh: vi.fn(),
  },
}));

// Mock environment variables
process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
process.env.SUPABASE_SERVICE_ROLE_KEY = "test-key";
process.env.ENQUIRY_EMAIL_TO = "test@example.com";
process.env.ENQUIRY_EMAIL_FROM = "test@example.com";
process.env.EMAIL_API_URL = "https://api.resend.com/emails";
process.env.EMAIL_API_KEY = "test-key";
process.env.ENQUIRY_WEBHOOK_URL = "https://webhook.test";
process.env.ENQUIRY_WEBHOOK_SECRET = "test-secret";

// Suppress console.error in tests (but keep console.log for debugging)
const originalError = console.error;
console.error = (...args) => {
  if (
    args[0]?.includes?.("Warning: ReactDOM.render is no longer supported") ||
    args[0]?.includes?.("act(...)")
  ) {
    return;
  }
  originalError.call(console, ...args);
};
