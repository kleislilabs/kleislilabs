"use client";

import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { blogConfig } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";
import { NavigationMenu } from "@/components/ui/navigation-menu";
import { Menu, X } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 backdrop-blur-sm flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
            <Logo variant="monogram" size="sm" />
            <span className="font-bold text-lg sm:text-xl tracking-tight truncate">
              {blogConfig.title}
            </span>
          </Link>
        </div>

        <NavigationMenu
          className="hidden md:flex"
          items={blogConfig.navigation.map((item) => ({
            title: item.label,
            href: item.href,
          }))}
        />

        <div className="flex items-center space-x-2">
          <div className="hidden md:block">
            <ThemeToggle />
          </div>

          {/* The mobile menu is a Radix Dialog: focus is trapped inside it, Escape closes it,
              and focus returns to the menu button afterwards. */}
          <DialogPrimitive.Root>
            <DialogPrimitive.Trigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden h-9 w-9 p-0"
                aria-label="Open menu"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </Button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
              <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 md:hidden" />
              <DialogPrimitive.Content
                className="fixed inset-0 z-50 md:hidden bg-background overflow-y-auto"
                aria-describedby={undefined}
              >
                <div className="flex items-center justify-between p-4 border-b">
                  <DialogPrimitive.Title className="text-lg font-semibold">Menu</DialogPrimitive.Title>
                  <DialogPrimitive.Close asChild>
                    <Button variant="ghost" size="sm" aria-label="Close menu" className="h-10 w-10 p-0">
                      <X className="h-6 w-6" aria-hidden="true" />
                    </Button>
                  </DialogPrimitive.Close>
                </div>

                <div className="p-6">
                  <nav aria-label="Main">
                    <ul className="space-y-4">
                      {blogConfig.navigation.map((item) => (
                        <li key={item.href}>
                          <DialogPrimitive.Close asChild>
                            <Link
                              href={item.href}
                              className="block px-4 py-4 text-lg font-medium hover:bg-accent rounded-lg border transition-colors"
                            >
                              {item.label}
                            </Link>
                          </DialogPrimitive.Close>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="mt-8 pt-6 border-t">
                    <div className="flex items-center justify-between">
                      <span className="text-base font-medium text-muted-foreground">Theme</span>
                      <ThemeToggle />
                    </div>
                  </div>
                </div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        </div>
      </div>
    </header>
  );
}
