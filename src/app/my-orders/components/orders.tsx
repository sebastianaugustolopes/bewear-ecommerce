"use client";

import Image from "next/image";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import { Badge } from "@/src/components/ui/badge";
import { Card, CardContent } from "@/src/components/ui/card";
import { Separator } from "@/src/components/ui/separator";
import { orderTable } from "@/src/db/schema";
import { formatCentsToBRL } from "@/src/helpers/money";

interface OrdersProps {
  orders: Array<{
    id: string;
    totalPriceInCents: number;
    status: (typeof orderTable.$inferSelect)["status"];
    createdAt: Date;
    items: Array<{
      id: string;
      imageUrl: string;
      productName: string;
      productVariantName: string;
      priceInCents: number;
      quantity: number;
    }>;
  }>;
}

const statusConfig = {
  paid: {
    label: "Pedido Confirmado",
    variant: "default" as const,
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
  pending: {
    label: "Aguardando Pagamento",
    variant: "outline" as const,
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  canceled: {
    label: "Pedido Cancelado",
    variant: "destructive" as const,
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
  },
};

const Orders = ({ orders }: OrdersProps) => {
  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const config = statusConfig[order.status];
        const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
        
        return (
          <Card key={order.id} className="overflow-hidden border-2 hover:shadow-xl transition-all duration-300 dark:bg-gray-900">
            <CardContent className="p-0">
              <Accordion type="single" collapsible>
                <AccordionItem value="item-1" className="border-none">
                  <AccordionTrigger className="hover:no-underline px-6 py-5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-4 pr-4">
                      {/* Left side - Status e data */}
                      <div className="flex flex-col gap-3 text-left">
                        <Badge variant={config.variant} className="w-fit gap-2">
                          {config.icon}
                          {config.label}
                        </Badge>
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span>
                            {new Date(order.createdAt).toLocaleDateString("pt-BR", {
                              day: "2-digit",
                              month: "long",
                              year: "numeric",
                            })}
                          </span>
                          <span className="text-gray-400">•</span>
                          <span>
                            {new Date(order.createdAt).toLocaleTimeString("pt-BR", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>

                      {/* Right side - Resumo e total */}
                      <div className="flex flex-col items-start sm:items-end gap-2">
                        <Badge variant="secondary" className="text-sm">
                          {itemCount} {itemCount === 1 ? "item" : "itens"}
                        </Badge>
                        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                          {formatCentsToBRL(order.totalPriceInCents)}
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  
                  <AccordionContent className="px-6 pb-6">
                    <div className="pt-4">
                      {/* Lista de produtos */}
                      <div className="space-y-4 mb-6">
                        {order.items.map((product, index) => (
                          <div key={product.id}>
                            <div className="flex gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                              {/* Imagem do produto */}
                              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
                                <Image
                                  src={product.imageUrl}
                                  alt={product.productName}
                                  fill
                                  className="object-cover"
                                />
                              </div>

                              {/* Detalhes do produto */}
                              <div className="flex flex-1 flex-col justify-center gap-1">
                                <p className="font-semibold text-gray-900 dark:text-gray-100 text-base">
                                  {product.productName}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                  {product.productVariantName}
                                </p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="secondary" className="text-xs">
                                    Qtd: {product.quantity}
                                  </Badge>
                                </div>
                              </div>

                              {/* Preço */}
                              <div className="flex flex-col justify-center items-end gap-1">
                                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                                  {formatCentsToBRL(product.priceInCents * product.quantity)}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  {formatCentsToBRL(product.priceInCents)} cada
                                </p>
                              </div>
                            </div>
                            {index < order.items.length - 1 && (
                              <Separator className="my-4" />
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Resumo financeiro */}
                      <div className="rounded-xl bg-linear-to-br from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 p-6 border-2 border-gray-200 dark:border-gray-700">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-gray-700 dark:text-gray-300">
                            <span className="text-sm font-medium">Subtotal</span>
                            <span className="text-base font-semibold">
                              {formatCentsToBRL(order.totalPriceInCents)}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between text-gray-700 dark:text-gray-300">
                            <span className="text-sm font-medium">Frete</span>
                            <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/40 border-green-200 dark:border-green-800">
                              GRÁTIS
                            </Badge>
                          </div>
                          
                          <Separator className="my-4" />
                          
                          <div className="flex items-center justify-between">
                            <span className="text-base font-bold text-gray-900 dark:text-gray-100">Total do Pedido</span>
                            <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                              {formatCentsToBRL(order.totalPriceInCents)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Informações extras */}
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Badge variant="outline" className="gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="font-medium">ID: {order.id.slice(0, 8)}</span>
                        </Badge>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default Orders;