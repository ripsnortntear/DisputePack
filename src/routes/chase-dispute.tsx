import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["chase-dispute"];

export const Route = createFileRoute("/chase-dispute")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
