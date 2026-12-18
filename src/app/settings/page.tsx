import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SettingsForms } from "@/components/settings/settings-forms";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Forms with live checks. Try leaving a field empty or typing a wrong email." />
      <SettingsForms />
    </>
  );
}
