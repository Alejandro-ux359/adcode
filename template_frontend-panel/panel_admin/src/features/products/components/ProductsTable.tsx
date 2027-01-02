import { Eye, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { IconButton } from "@/components/ui/icon-button";
import { VisualCheckbox } from "@/components/ui/visual-checkbox";
import { t } from "@/lib/i18n";
import { getProductStatusLabel, type Product } from "../products-content";
import {
  formatProductDate,
  formatProductPrice,
  tWith,
} from "../product-utils";
import { ProductThumb } from "./ProductThumb";

type ProductsTableProps = {
  products: Product[];
  className?: string;
};

// Casilla | Producto (flexible) | Stock | Precio | Estado | Actualización | Acciones
const gridCols =
  "grid grid-cols-[24px_minmax(220px,1fr)_60px_104px_116px_120px_132px] items-center gap-x-4 px-5";

export function ProductsTable({ products, className }: ProductsTableProps) {
  return (
    <div
      className={`overflow-x-auto rounded-[20px] border border-border bg-muted shadow-[0_2px_14px_rgba(15,29,66,0.04)] ${className ?? ""}`}
    >
      <div className="min-w-[912px]">
        <div
          className={`${gridCols} h-[56px] bg-muted text-[14px] font-semibold whitespace-nowrap text-foreground`}
        >
          <div className="flex">
            <VisualCheckbox label={t("products.table.selectAll")} />
          </div>
          <div>{t("products.table.product")}</div>
          <div className="text-right">{t("products.table.stock")}</div>
          <div className="text-right">{t("products.table.price")}</div>
          <div>{t("products.table.status")}</div>
          <div>{t("products.table.updated")}</div>
          <div className="text-right">{t("products.table.actions")}</div>
        </div>

        <ul>
          {products.map((product) => {
            const published = product.status === "published";
            const { date, time } = formatProductDate(product.updatedAt);

            return (
              <li
                key={product.id}
                className={`${gridCols} min-h-[76px] border-b border-border py-2 last:border-b-0`}
              >
                <div className="flex">
                  <VisualCheckbox
                    label={tWith("products.table.selectOne", {
                      name: product.name,
                    })}
                  />
                </div>
                <div className="flex min-w-0 items-center gap-4">
                  <div className="shrink-0">
                    <ProductThumb
                      src={product.image}
                      alt={product.name}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[16px] leading-tight font-semibold text-foreground">
                      {product.name}
                    </p>
                    <p className="mt-1 truncate text-[14px] leading-tight text-muted-foreground">
                      {product.descriptionShort}
                    </p>
                  </div>
                </div>
                <div className="text-right text-[16px] font-semibold text-foreground tabular-nums">
                  {product.stock}
                </div>
                <div className="text-right text-[16px] font-semibold whitespace-nowrap text-foreground tabular-nums">
                  {formatProductPrice(product.price)}
                </div>
                <div>
                  <Badge
                    variant={published ? "success" : "info"}
                    className="h-[30px] gap-2 px-3 py-0 text-[13px] font-semibold whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${published ? "bg-[#22a45d]" : "bg-primary"}`}
                    />
                    {getProductStatusLabel(product.status)}
                  </Badge>
                </div>
                <div className="leading-snug whitespace-nowrap">
                  <p className="text-[14px] text-foreground">{date}</p>
                  {time && <p className="text-[13px] text-muted-foreground">{time}</p>}
                </div>
                <div className="flex items-center justify-end gap-2">
                  <IconButton
                    tone="outline"
                    label={tWith("products.table.view", { name: product.name })}
                  >
                    <Eye strokeWidth={2} />
                  </IconButton>
                  <IconButton
                    tone="outline"
                    label={tWith("products.table.edit", { name: product.name })}
                  >
                    <Pencil strokeWidth={2} />
                  </IconButton>
                  <IconButton
                    tone="outline"
                    label={tWith("products.table.delete", {
                      name: product.name,
                    })}
                  >
                    <Trash2 strokeWidth={2} />
                  </IconButton>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
