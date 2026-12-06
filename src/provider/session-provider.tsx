import GlobalLoader from "@/components/global-loader";
import supabase from "@/lib/supabase";
import { useSetSession, useIsSessionLoaded } from "@/store/session";
import { useEffect, type ReactNode } from "react";

export default function SessionProvider({ children }: { children: ReactNode }) {
  const setSession = useSetSession();
  const isSessionLoaded = useIsSessionLoaded();

  useEffect(() => {
    supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
    });
  }, []);
  return <GlobalLoader />;

  if (!isSessionLoaded) return <GlobalLoader />;

  return children;
}
