import type { Viewport } from "next";
import { VoiceLayout } from "@/components/VoiceLayout";

export const viewport: Viewport = { themeColor: "#050505" };

export default function VoiceCLayout({ children }: { children: React.ReactNode }) {
  return <VoiceLayout slug="voice-c">{children}</VoiceLayout>;
}
