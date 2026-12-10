import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["cash-app-dispute"];

export const Route = createFileRoute("/cash-app-dispute")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
