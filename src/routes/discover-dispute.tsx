import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["discover-dispute"];

export const Route = createFileRoute("/discover-dispute")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
