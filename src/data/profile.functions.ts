import { createServerFn } from "@tanstack/react-start";
import type { MyProfile, SessionUser } from "@/data/profile";

export const getSessionUser = createServerFn({ method: "GET" }).handler(async (): Promise<SessionUser | null> => {
  const { getRequest, setResponseHeader } = await import("@tanstack/react-start/server");
  setResponseHeader("Cache-Control", "private, no-store");
  const { readSession, publicUser, renewedSessionCookie } = await import("@/data/auth.server");
  const request = getRequest();
  const renewed = renewedSessionCookie(request);
  if (renewed) setResponseHeader("Set-Cookie", renewed);
  return publicUser(readSession(request));
});

export const getMyProfile = createServerFn({ method: "GET" }).handler(async (): Promise<MyProfile> => {
  const { getRequest, setResponseHeader } = await import("@tanstack/react-start/server");
  setResponseHeader("Cache-Control", "private, no-store");
  const { readSession, publicUser, getCommunityMembership, renewedSessionCookie } = await import("@/data/auth.server");
  const { fetchPlayerProfile } = await import("@/data/profile.server");
  const request = getRequest();
  const session = readSession(request);
  if (!session) return { user: null, stats: null };
  const renewed = renewedSessionCookie(request);
  if (renewed) setResponseHeader("Set-Cookie", renewed);
  const [liveMembership, stats] = await Promise.all([
    getCommunityMembership(session.id), fetchPlayerProfile(session.id),
  ]);
  const recent = session.membershipCheckedAt && Date.now() - session.membershipCheckedAt < 300000;
  const saved = session.joinStatus;
  const membership = liveMembership === "unknown" && recent && saved && saved !== "failed"
    ? saved : liveMembership;
  return { user: publicUser(session, membership), stats };
});
