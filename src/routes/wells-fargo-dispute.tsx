import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["wells-fargo-dispute"];

export const Route = createFileRoute("/wells-fargo-dispute")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
