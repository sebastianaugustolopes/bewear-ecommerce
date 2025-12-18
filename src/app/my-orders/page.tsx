import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import Link from "next/link";

import { auth } from "@/lib/auth";
import { Navbar } from "@/src/components/common/navbar";
import { db } from "@/src/db";
import { orderTable } from "@/src/db/schema";

import { AuthGuard } from "./components/auth-guard";
import Orders from "./components/orders";

const MyOrdersPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Fetch ALL orders without pagination
  const orders = session?.user?.id
    ? await db.query.orderTable.findMany({
        where: eq(orderTable.userId, session.user.id),
        orderBy: [desc(orderTable.createdAt)],
        with: {
          items: {
            with: {
              productVariant: {
                with: {
                  product: true,
                },
              },
            },
          },
        },
      })
    : [];

  return (
    <AuthGuard>
      <div className="flex min-h-screen flex-col bg-linear-to-b from-gray-50/50 to-white dark:from-gray-950/50 dark:to-black">
        <Navbar />

        <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="mx-auto max-w-6xl">
            {/* Page header with improved design */}
            <div className="mb-8 lg:mb-12">
              <div className="mb-2 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-black to-gray-700 shadow-lg dark:from-white dark:to-gray-300">
                  <svg
                    className="h-6 w-6 text-white dark:text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 lg:text-4xl dark:text-gray-100">
                    Meus Pedidos
                  </h1>
                </div>
              </div>
              <p className="ml-15 text-base text-gray-600 lg:text-lg dark:text-gray-400">
                Acompanhe o histórico e status de suas compras
              </p>

              {/* Quick stats */}
              {orders.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Total de Pedidos
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {orders.length}
                    </p>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Pedidos Pagos
                    </p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {orders.filter((o) => o.status === "paid").length}
                    </p>
                  </div>
                  <div className="hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:block dark:border-gray-800 dark:bg-gray-900">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Pendentes
                    </p>
                    <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                      {orders.filter((o) => o.status === "pending").length}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Content container */}
            {orders.length === 0 ? (
              // Improved empty state with illustration
              <div className="rounded-3xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900">
                <div className="px-4 py-20 text-center lg:py-32">
                  <div className="mx-auto max-w-md">
                    {/* Custom SVG illustration */}
                    <div className="mx-auto mb-8">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-full bg-linear-to-r from-gray-100 to-gray-200 opacity-50 blur-3xl dark:from-gray-800 dark:to-gray-700" />
                        <svg
                          className="relative mx-auto h-32 w-32 lg:h-40 lg:w-40"
                          viewBox="0 0 200 200"
                          fill="none"
                        >
                          <circle
                            cx="100"
                            cy="100"
                            r="80"
                            className="fill-gray-100 dark:fill-gray-800"
                          />
                          <path
                            d="M70 80c0-11 9-20 20-20h20c11 0 20 9 20 20v10H70V80z"
                            className="fill-gray-300 dark:fill-gray-700"
                          />
                          <rect
                            x="50"
                            y="90"
                            width="100"
                            height="60"
                            rx="8"
                            className="fill-gray-200 dark:fill-gray-700"
                          />
                          <path
                            d="M80 110h40M80 130h30"
                            className="stroke-gray-400 dark:stroke-gray-600"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>

                    <h2 className="mb-3 text-2xl font-bold text-gray-900 lg:text-3xl dark:text-gray-100">
                      Nenhum pedido ainda
                    </h2>
                    <p className="mb-8 text-base leading-relaxed text-gray-600 lg:text-lg dark:text-gray-400">
                      Parece que você ainda não fez nenhuma compra. Explore
                      nossa loja e encontre produtos incríveis!
                    </p>

                    <Link
                      href="/"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-black to-gray-800 px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:scale-105 hover:shadow-xl dark:from-white dark:to-gray-200 dark:text-black"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                        />
                      </svg>
                      Começar a Comprar
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              // Orders list
              <div className="space-y-6">
                <Orders
                  orders={orders.map((order) => ({
                    id: order.id,
                    totalPriceInCents: order.totalPriceInCents,
                    status: order.status,
                    createdAt: order.createdAt,
                    items: order.items.map((item) => ({
                      id: item.id,
                      imageUrl: item.productVariant.imageUrl,
                      productName: item.productVariant.product.name,
                      productVariantName: item.productVariant.name,
                      priceInCents: item.productVariant.priceInCents,
                      quantity: item.quantity,
                    })),
                  }))}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
};

export default MyOrdersPage;
