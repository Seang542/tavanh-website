import Image from "next/image";
import { ArrowUpRight, Camera, Heart, MapPin } from "lucide-react";

import { profile, ui } from "@/data/profile";
import { T } from "@/components/language";
import { SocialIcon, iconColors } from "@/components/social-icon";
import { ClickHearts, FloatingHearts, LoveButton, Sparkles } from "@/components/effects";
import { Gallery } from "@/components/gallery";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { asset, cn } from "@/lib/utils";

const initials = profile.name.en
  .split(" ")
  .map((w) => w[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

const facebook = profile.links.find((l) => l.icon === "facebook");
const messenger = profile.links.find((l) => l.icon === "messenger");

/** Section title with a little heart on each side. */
function SectionTitle({ text }: { text: { lo: string; en: string } }) {
  return (
    <h2 className="mb-4 text-center font-heading text-2xl font-semibold">
      <span className="inline-flex items-center gap-3">
        <Heart className="size-4 fill-rose-300 text-rose-300" />
        <T text={text} />
        <Heart className="size-4 fill-rose-300 text-rose-300" />
      </span>
    </h2>
  );
}

export default function Home() {
  return (
    <main className="relative isolate min-h-dvh overflow-x-clip pb-16">
      <FloatingHearts />
      <ClickHearts />

      {/* ---------- Cover ---------- */}
      <div
        className={
          profile.cover
            ? "relative w-full overflow-hidden"
            : "relative h-56 w-full overflow-hidden sm:h-72"
        }
      >
        {profile.cover ? (
          <>
            {/* Blurred copy fills the sides on wide screens */}
            <Image
              src={asset(profile.cover)}
              alt=""
              fill
              sizes="100vw"
              className="scale-110 object-cover opacity-60 blur-2xl"
            />
            {/* The whole photo, at its real shape (1600 x 1078) */}
            <div className="relative mx-auto aspect-[1600/1078] w-full max-w-3xl overflow-hidden sm:rounded-b-2xl sm:shadow-lg">
              <Image
                src={asset(profile.cover)}
                alt=""
                fill
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-rose-200 via-orange-100 to-pink-200">
            <div className="absolute -left-10 top-6 size-48 rounded-full bg-white/40 blur-3xl" />
            <div className="absolute right-0 bottom-0 size-64 rounded-full bg-rose-300/40 blur-3xl" />
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="mx-auto max-w-2xl px-4">
        {/* ---------- Profile header ---------- */}
        <section className="fade-up -mt-20 flex flex-col items-center text-center">
          <div className="relative">
            {/* soft glow + turning gradient ring */}
            <div
              aria-hidden
              className="glow-pulse absolute -inset-4 rounded-full bg-gradient-to-br from-rose-400 via-pink-400 to-orange-300 opacity-60 blur-2xl"
            />
            <div aria-hidden className="ring-spin absolute -inset-1.5 rounded-full" />
            <Sparkles />
            <Avatar className="relative size-36 overflow-hidden shadow-xl ring-4 ring-background sm:size-40">
              {profile.photo && (
                // Zoom in on her: she stands small in the lower middle of the photo.
                <AvatarImage
                  src={asset(profile.photo)}
                  alt={profile.name.en}
                  className="origin-[54%_72%] scale-[2.2]"
                />
              )}
              <AvatarFallback className="bg-gradient-to-br from-rose-400 to-pink-500 font-heading text-4xl text-white">
                {initials}
              </AvatarFallback>
            </Avatar>
            <span className="absolute right-1 bottom-2 flex size-9 items-center justify-center rounded-full bg-white shadow-md">
              <Heart className="heartbeat size-5 fill-rose-500 text-rose-500" />
            </span>
          </div>

          <h1 className="text-shimmer mt-6 pb-1 font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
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
                  "h-11 rounded-full bg-[#1877F2] px-6 text-white shadow-lg shadow-blue-300/40 transition hover:scale-105 hover:bg-[#1877F2]/90"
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
                  "h-11 rounded-full bg-white/80 px-6 backdrop-blur transition hover:scale-105"
                )}
              >
                <SocialIcon name="messenger" className="size-5 text-[#0084FF]" />
                <T text={ui.messageMe} />
              </a>
            )}
            <LoveButton label={ui.sendLove} />
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section className="fade-up mt-12 [animation-delay:120ms]">
          <Card className="shine rounded-3xl border border-rose-100 bg-white/75 shadow-lg shadow-rose-100/60 backdrop-blur-md transition duration-300 hover:shadow-xl hover:shadow-rose-200/70">
            <CardContent className="p-6 sm:p-8">
              <h2 className="flex items-center gap-2 font-heading text-2xl font-semibold">
                <Heart className="heartbeat size-5 fill-primary text-primary" />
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
                    <Badge
                      key={t.en}
                      variant="secondary"
                      className="rounded-full border border-rose-200 bg-gradient-to-r from-rose-50 to-orange-50 px-3 py-1 text-sm transition hover:-translate-y-0.5 hover:shadow-sm"
                    >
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
          <SectionTitle text={ui.findMe} />
          <div className="grid gap-3">
            {profile.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shine group flex items-center gap-4 rounded-2xl border border-rose-100 bg-white/75 p-4 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-lg hover:shadow-rose-200/60"
              >
                <span
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-xl transition duration-300 group-hover:scale-110 group-hover:rotate-6",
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
          <SectionTitle text={ui.moments} />
          {profile.gallery.length > 0 ? (
            <Gallery photos={profile.gallery} />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="shine flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-rose-100 via-pink-50 to-orange-50 text-rose-300 ring-1 ring-rose-100 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-rose-200/60"
                  >
                    <Camera className="size-8" />
                    <span className="text-xs">
                      <T text={ui.photo} /> {i + 1}
                    </span>
                  </div>
                ))}
            </div>
          )}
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
            <div className="gradient-move relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500 via-pink-500 to-orange-400 p-8 text-center text-primary-foreground shadow-xl shadow-rose-300/50">
              {/* hearts rising inside the box */}
              <Heart aria-hidden className="float-heart absolute -bottom-6 left-[8%] size-6 fill-white/30 text-transparent [animation-duration:9s]" />
              <Heart aria-hidden className="float-heart absolute -bottom-6 left-[28%] size-4 fill-white/25 text-transparent [animation-delay:-3s] [animation-duration:11s]" />
              <Heart aria-hidden className="float-heart absolute -bottom-6 left-[72%] size-5 fill-white/30 text-transparent [animation-delay:-6s] [animation-duration:10s]" />
              <Heart aria-hidden className="float-heart absolute -bottom-6 left-[90%] size-7 fill-white/20 text-transparent [animation-delay:-1s] [animation-duration:12s]" />

              <Heart aria-hidden className="heartbeat relative mx-auto mb-3 size-10 fill-white text-white drop-shadow" />
              <h2 className="relative font-heading text-2xl font-semibold sm:text-3xl">
                <T text={ui.stayConnected} />
              </h2>
              <p className="relative mx-auto mt-2 max-w-md opacity-90">
                <T text={ui.stayConnectedText} />
              </p>
              <a
                href={facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "relative mt-6 h-11 rounded-full px-6 shadow-lg transition hover:scale-105"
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
          <Heart className="heartbeat inline size-3.5 fill-primary text-primary" />
        </footer>
      </div>
    </main>
  );
}
