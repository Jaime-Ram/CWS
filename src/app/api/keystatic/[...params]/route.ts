import { makeRouteHandler } from "@keystatic/next/route-handler";
import config, { cmsAan } from "../../../../../keystatic.config";

const handler = makeRouteHandler({ config });
const uit = () => new Response("Niet gevonden", { status: 404 });

export const GET = cmsAan ? handler.GET : uit;
export const POST = cmsAan ? handler.POST : uit;
