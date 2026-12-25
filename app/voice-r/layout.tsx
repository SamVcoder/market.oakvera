import type { Viewport } from "next";
import { VoiceLayout } from "@/components/VoiceLayout";

export const viewport: Viewport = { themeColor: "#050505" };

export default function VoiceRLayout({ children }: { children: React.ReactNode }) {
  return <VoiceLayout slug="voice-r">{children}</VoiceLayout>;
}
