import { createServerFn } from "@tanstack/react-start";
import type { MyProfile, SessionUser } from "@/data/profile";

export const getSessionUser = createServerFn({ method: "GET" }).handler(async (): Promise<SessionUser | null> => {
  const { getRequest, setResponseHeader } = await import("@tanstack/react-start/server");
  setResponseHeader("Cache-Control", "private, no-store");
  const { readSession, publicUser } = await import("@/data/auth.server");
  return publicUser(readSession(getRequest()));
});

export const getMyProfile = createServerFn({ method: "GET" }).handler(async (): Promise<MyProfile> => {
  const { getRequest, setResponseHeader } = await import("@tanstack/react-start/server");
  setResponseHeader("Cache-Control", "private, no-store");
  const { readSession, publicUser, getCommunityMembership } = await import("@/data/auth.server");
  const { fetchPlayerProfile } = await import("@/data/profile.server");
  const session = readSession(getRequest());
  if (!session) return { user: null, stats: null };
  const [liveMembership, stats] = await Promise.all([
    getCommunityMembership(session.id), fetchPlayerProfile(session.id),
  ]);
  const recent = session.membershipCheckedAt && Date.now() - session.membershipCheckedAt < 300000;
  const saved = session.joinStatus;
  const membership = liveMembership === "unknown" && recent && saved && saved !== "failed"
    ? saved : liveMembership;
  return { user: publicUser(session, membership), stats };
});
