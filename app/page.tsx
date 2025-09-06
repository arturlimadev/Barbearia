import Header from "./_components/header"
import { Button } from "./_components/ui/button"
import Image from "next/image"
import { db } from "./_lib/prisma"
import BarbershopItem from "./_components/barbershop-item"
import { quickSearchOptions } from "./_constants/search"
import BookingItem from "./_components/booking-item"
import Search from "./_components/search"
import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "./_lib/auth"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { getConfirmedBookings } from "./_data/get-confirmed-bookings"

const Home = async () => {
  const session = await getServerSession(authOptions)

  const [barbershops, popularBarbershops, confirmedBookings] = await Promise.all([
    db.barbershop.findMany(),
    db.barbershop.findMany({
      orderBy: { name: "desc" },
    }),
    getConfirmedBookings(),
  ])

  return (
    <div>
      <Header />

      <main className="p-5 lg:p-10 max-w-7xl mx-auto">
        {/* Saudação */}
        <section>
          <h2 className="text-xl lg:text-2xl font-bold">
            Olá, {session?.user ? session.user.name : "bem vindo"}!
          </h2>
          <p className="text-sm lg:text-base text-gray-600">
            <span className="capitalize">
              {format(new Date(), "EEEE, dd", { locale: ptBR })}
            </span>
            <span>&nbsp;de&nbsp;</span>
            <span className="capitalize">
              {format(new Date(), "MMMM", { locale: ptBR })}
            </span>
          </p>
        </section>

        {/* Busca */}
        <section className="mt-6 lg:mt-10">
          <Search />
        </section>

        {/* Busca rápida */}
        <section className="mt-6 lg:mt-10 flex gap-3 flex-wrap lg:gap-4 overflow-x-auto lg:overflow-visible">
          {quickSearchOptions.map((option) => (
            <Button
              className="gap-2"
              variant="secondary"
              key={option.title}
              asChild
            >
              <Link href={`/barbershops?service=${option.title}`}>
                <Image
                  src={option.imageUrl}
                  width={16}
                  height={16}
                  alt={option.title}
                />
                {option.title}
              </Link>
            </Button>
          ))}
        </section>

        {/* Banner */}
        <section className="relative mt-6 lg:mt-10 h-[150px] lg:h-[250px] w-full">
          <Image
            alt="Agende nos melhores com FSW Barber"
            src="/banner-01.png"
            fill
            className="rounded-xl object-cover"
          />
        </section>

        {/* Agendamentos confirmados */}
        {confirmedBookings.length > 0 && (
          <section>
            <h2 className="mb-3 mt-6 text-xs font-bold uppercase text-gray-400">
              Agendamentos
            </h2>
            <div className="flex gap-3 overflow-x-auto lg:grid lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
              {confirmedBookings.map((booking) => (
                <BookingItem
                  key={booking.id}
                  booking={JSON.parse(JSON.stringify(booking))}
                />
              ))}
            </div>
          </section>
        )}

        {/* Recomendados */}
        <section>
          <h2 className="mb-3 mt-6 text-xs font-bold uppercase text-gray-400">
            Recomendados
          </h2>
          <div className="flex gap-4 overflow-x-auto lg:grid lg:grid-cols-3 lg:gap-6 [&::-webkit-scrollbar]:hidden">
            {barbershops.map((barbershop) => (
              <BarbershopItem key={barbershop.id} barbershop={barbershop} />
            ))}
          </div>
        </section>

        {/* Populares */}
        <section>
          <h2 className="mb-3 mt-6 text-xs font-bold uppercase text-gray-400">
            Populares
          </h2>
          <div className="flex gap-4 overflow-x-auto lg:grid lg:grid-cols-3 lg:gap-6 [&::-webkit-scrollbar]:hidden">
            {popularBarbershops.map((barbershop) => (
              <BarbershopItem key={barbershop.id} barbershop={barbershop} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home
