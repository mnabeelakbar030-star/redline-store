import { Dialog } from "./Dialog";
export function Drawer(props: React.ComponentProps<typeof Dialog>) {
  return <Dialog {...props} className={`drawer ${props.className || ""}`} />;
}
