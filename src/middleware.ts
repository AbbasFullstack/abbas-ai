import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: { signIn: "/login" },
});

export const config = {
  // Protect /chat — must be logged in. Everything else is public.
  matcher: ["/chat/:path*"],
};
