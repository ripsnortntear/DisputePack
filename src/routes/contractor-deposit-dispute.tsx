import { createFileRoute } from "@tanstack/react-router";

import { GuidePage, guideHead } from "~/components/GuidePage";
import { GUIDES } from "~/lib/guides";

const guide = GUIDES["contractor-deposit-dispute"];

export const Route = createFileRoute("/contractor-deposit-dispute")({
  head: () => guideHead(guide),
  component: () => <GuidePage guide={guide} />,
});
