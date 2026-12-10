import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["cancelled-subscription"];

export const Route = createFileRoute("/cancelled-subscription")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
