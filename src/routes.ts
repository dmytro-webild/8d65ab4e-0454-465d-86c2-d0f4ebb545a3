export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
];

export const demoRoutes: Route[] = [
  { path: '/demos/real-estate', label: 'Verdant Estates', pageFile: 'DemoPage' },
  { path: '/demos/cafe', label: 'Kora Fizz', pageFile: 'DemoPage' },
  { path: '/demos/automotive', label: 'Veloce Atelier', pageFile: 'DemoPage' },
  { path: '/demos/electronics', label: 'Vektor Audio', pageFile: 'DemoPage' },
];
