import type { Viewport } from "next";
import { VoiceLayout } from "@/components/VoiceLayout";

export const viewport: Viewport = { themeColor: "#090a09" };

export default function VoiceCLayout({ children }: { children: React.ReactNode }) {
  return <VoiceLayout slug="voice-c">{children}</VoiceLayout>;
}
