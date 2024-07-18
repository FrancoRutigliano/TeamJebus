import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { Link } from "react-scroll";

const navigation = [
  { name: "Home", href: "home" },
  { name: "Nosotros", href: "nosotros" },
  { name: "Preguntas", href: "preguntas" },
  { name: "Locación", href: "locacion" },
  { name: "Horarios", href: "locacion" },
  { name: "Contacto", href: "contacto" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="">
      <header className="absolute inset-x-0 top-0 z-50">
        {/* Navbar */}
        <nav
          className="bg-black opacity-70 text-white flex items-center justify-between p-8 lg:px-16"
          aria-label="Global"
        >
          <div className="flex  order-1">
            <a to="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Team Jebus Jiu-Jitsu</span>
              <img
                className="h-12 w-auto"
                src="/jiujitsu-logo.svg"
                alt="Team Jebus Jiu-Jitsu logo"
              />
            </a>
          </div>

          {/* Mobil button open */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-[--text2]"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon className="h-10 w-10" aria-hidden="true" />
            </button>
          </div>
          {/* Map for navigation */}
          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((item) => (
              <Link
                smooth={true}
                duration={500}
                key={item.name}
                to={item.href}
                className="cursor-pointer text-xl font-semibold leading-6 text-[--text]"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>

        <Dialog
          className="lg:hidden"
          open={mobileMenuOpen}
          onClose={setMobileMenuOpen}
        >
          <div className="fixed inset-0 z-50" />
          <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-black text-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-white">
            <div className="flex items-center justify-between">
              <a to="/" className="-m-1.5 p-1.5">
                <span className="sr-only">Team Jebus Jiu-Jitsu</span>
                <img
                  className="h-12 w-auto"
                  src="/jiujitsu-logo.svg"
                  alt="Team Jebus Jiu-Jitsu logo"
                />
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-[--text2]"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon className="h-10 w-10" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-10 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <Link
                      smooth={true}
                      duration={500}
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-4 text-base font-semibold leading-7 text-[--text] hover:bg-gray-50"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>
    </div>
  );
}
