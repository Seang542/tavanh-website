import Image from "next/image";
import { ArrowUpRight, Camera, Heart, MapPin } from "lucide-react";

import { profile, ui } from "@/data/profile";
import { T } from "@/components/language";
import { SocialIcon, iconColors } from "@/components/social-icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const initials = profile.name.en
  .split(" ")
  .map((w) => w[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

const facebook = profile.links.find((l) => l.icon === "facebook");
const messenger = profile.links.find((l) => l.icon === "messenger");

export default function Home() {
  return (
    <main className="min-h-dvh pb-16">
      {/* ---------- Cover ---------- */}
      <div className="relative h-56 w-full overflow-hidden sm:h-72">
        {profile.cover ? (
          <Image src={profile.cover} alt="" fill priority className="object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-rose-200 via-orange-100 to-pink-200">
            <div className="absolute -left-10 top-6 size-48 rounded-full bg-white/40 blur-3xl" />
            <div className="absolute right-0 bottom-0 size-64 rounded-full bg-rose-300/40 blur-3xl" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
      </div>

      <div className="mx-auto max-w-2xl px-4">
        {/* ---------- Profile header ---------- */}
        <section className="fade-up -mt-20 flex flex-col items-center text-center">
          <Avatar className="size-36 shadow-xl ring-4 ring-background sm:size-40">
            {profile.photo && <AvatarImage src={profile.photo} alt={profile.name.en} />}
            <AvatarFallback className="bg-gradient-to-br from-rose-400 to-pink-500 font-heading text-4xl text-white">
              {initials}
            </AvatarFallback>
          </Avatar>

          <h1 className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            <T text={profile.name} />
          </h1>
          <p className="mt-3 font-heading text-lg italic text-muted-foreground">
            <T text={profile.tagline} />
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-4" /> <T text={profile.location} />
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {facebook && (
              <a
                href={facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 rounded-full bg-[#1877F2] px-6 text-white hover:bg-[#1877F2]/90"
                )}
              >
                <SocialIcon name="facebook" className="size-5" />
                <T text={ui.followFacebook} />
              </a>
            )}
            {messenger && (
              <a
                href={messenger.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 rounded-full px-6"
                )}
              >
                <SocialIcon name="messenger" className="size-5 text-[#0084FF]" />
                <T text={ui.messageMe} />
              </a>
            )}
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section className="fade-up mt-12 [animation-delay:120ms]">
          <Card className="rounded-3xl border-none shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-heading text-2xl font-semibold">
                <Heart className="size-5 fill-primary text-primary" />
                <T text={ui.aboutMe} />
              </h2>
              <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
                {profile.about.map((p, i) => (
                  <p key={i}>
                    <T text={p} />
                  </p>
                ))}
              </div>
              {profile.tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {profile.tags.map((t) => (
                    <Badge key={t.en} variant="secondary" className="rounded-full px-3 py-1 text-sm">
                      <T text={t} />
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* ---------- Links ---------- */}
        <section className="fade-up mt-10 [animation-delay:200ms]">
          <h2 className="mb-4 text-center font-heading text-2xl font-semibold">
            <T text={ui.findMe} />
          </h2>
          <div className="grid gap-3">
            {profile.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-xl",
                    iconColors[link.icon]
                  )}
                >
                  <SocialIcon name={link.icon} className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{link.label}</span>
                  {link.note && (
                    <span className="block truncate text-sm text-muted-foreground">
                      <T text={link.note} />
                    </span>
                  )}
                </span>
                <ArrowUpRight className="size-5 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </a>
            ))}
          </div>
        </section>

        {/* ---------- Gallery ---------- */}
        <section className="fade-up mt-12 [animation-delay:280ms]">
          <h2 className="mb-4 text-center font-heading text-2xl font-semibold">
            <T text={ui.moments} />
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {profile.gallery.length > 0
              ? profile.gallery.map((src, i) => (
                  <div
                    key={src}
                    className={cn(
                      "relative overflow-hidden rounded-2xl bg-muted",
                      i % 5 === 0 ? "row-span-2 aspect-[3/4] sm:aspect-auto" : "aspect-square"
                    )}
                  >
                    <Image
                      src={src}
                      alt={`Photo ${i + 1}`}
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                ))
              : Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-rose-100 to-orange-50 text-rose-300"
                  >
                    <Camera className="size-8" />
                    <span className="text-xs">
                      <T text={ui.photo} /> {i + 1}
                    </span>
                  </div>
                ))}
          </div>
          {facebook && (
            <p className="mt-4 text-center text-sm text-muted-foreground">
              <T text={ui.seeMore} />{" "}
              <a
                href={facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                <T text={ui.myFacebook} />
              </a>
            </p>
          )}
        </section>

        {/* ---------- Call to action ---------- */}
        {facebook && (
          <section className="fade-up mt-12 [animation-delay:360ms]">
            <div className="rounded-3xl bg-gradient-to-br from-primary to-rose-400 p-8 text-center text-primary-foreground shadow-lg">
              <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
                <T text={ui.stayConnected} />
              </h2>
              <p className="mx-auto mt-2 max-w-md opacity-90">
                <T text={ui.stayConnectedText} />
              </p>
              <a
                href={facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "mt-6 h-11 rounded-full px-6"
                )}
              >
                <SocialIcon name="facebook" className="size-5 text-[#1877F2]" />
                <T text={ui.visitFacebook} />
              </a>
            </div>
          </section>
        )}

        {/* ---------- Footer ---------- */}
        <Separator className="mt-14" />
        <footer className="mt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} <T text={profile.name} /> · <T text={ui.madeWith} />{" "}
          <Heart className="inline size-3.5 fill-primary text-primary" />
        </footer>
      </div>
    </main>
  );
}
