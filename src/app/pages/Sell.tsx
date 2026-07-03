import { useState } from "react";
import { ArrowLeft, ArrowRight, Car, Check, Sparkles, Upload, Watch, Wrench } from "lucide-react";
import { Section } from "../components/common/Section";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Category, categoryLabel, useNav } from "../router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { formatPrice } from "../data/listings";
import { useMarketplace } from "../marketplace-state";
import { BackButton } from "../components/common/BackButton";

const steps = ["Category", "Vehicle", "History", "Photos", "Price", "Seller", "Preview", "Publish"];

const catOptions: { c: Category; icon: typeof Car; copy: string }[] = [
  { c: "cars", icon: Car, copy: "List a car." },
  { c: "parts", icon: Wrench, copy: "Performance or OEM parts." },
  { c: "watches", icon: Watch, copy: "Collectible timepieces." },
  { c: "cool-stuff", icon: Sparkles, copy: "Lifestyle, art, accessories." },
];

const selectOptions = {
  itemCondition: ["New", "Excellent", "Very good", "Good", "Restored", "Used"],
  itemFulfillment: ["Shipping", "Pickup", "Shipping or pickup"],
  watchDocuments: ["Full set", "Box and papers", "Watch only"],
  bodyStyle: ["Coupe", "Sedan", "SUV", "Hatchback", "Convertible", "Wagon", "Pickup", "Van"],
  transmission: ["Automatic", "Manual", "DCT", "CVT"],
  fuelType: ["Petrol", "Diesel", "Hybrid", "Plug-in hybrid", "Electric"],
  specification: ["GCC", "European", "US", "Japanese", "Other import"],
  condition: ["Excellent", "Very good", "Good", "Fair", "Project car"],
  serviceHistory: ["Full service history", "Partial service history", "No service history"],
  accidentHistory: ["No known accidents", "Previously repaired", "Unknown"],
  financeStatus: ["Finance cleared", "Finance outstanding", "Not applicable"],
  sellerType: ["Private seller", "Dealer"],
  priceType: ["Negotiable", "Fixed"],
  contactMethod: ["Phone", "Email", "WhatsApp"],
};

type CarForm = {
  itemTitle: string;
  itemBrand: string;
  itemDetail: string;
  itemFit: string;
  itemMaterial: string;
  itemCondition: string;
  itemFulfillment: string;
  make: string;
  model: string;
  variant: string;
  year: string;
  bodyStyle: string;
  exteriorColor: string;
  interiorColor: string;
  specification: string;
  mileage: string;
  transmission: string;
  fuelType: string;
  engineSize: string;
  driveType: string;
  vin: string;
  keys: string;
  condition: string;
  serviceHistory: string;
  accidentHistory: string;
  modifications: string;
  warranty: string;
  financeStatus: string;
  registrationExpiry: string;
  location: string;
  description: string;
  price: string;
  priceType: string;
  videoUrl: string;
  sellerType: string;
  sellerName: string;
  phone: string;
  email: string;
  contactMethod: string;
};

const initialCarForm: CarForm = {
  itemTitle: "",
  itemBrand: "",
  itemDetail: "",
  itemFit: "",
  itemMaterial: "",
  itemCondition: "",
  itemFulfillment: "",
  make: "",
  model: "",
  variant: "",
  year: "",
  bodyStyle: "",
  exteriorColor: "",
  interiorColor: "",
  specification: "",
  mileage: "",
  transmission: "",
  fuelType: "",
  engineSize: "",
  driveType: "",
  vin: "",
  keys: "",
  condition: "",
  serviceHistory: "",
  accidentHistory: "",
  modifications: "",
  warranty: "",
  financeStatus: "",
  registrationExpiry: "",
  location: "Dubai, UAE",
  description: "",
  price: "",
  priceType: "Negotiable",
  videoUrl: "",
  sellerType: "",
  sellerName: "",
  phone: "",
  email: "",
  contactMethod: "Phone",
};

const requiredByStep: Partial<Record<number, Array<keyof CarForm>>> = {
  1: [
    "make",
    "model",
    "year",
    "bodyStyle",
    "exteriorColor",
    "specification",
    "mileage",
    "transmission",
    "fuelType",
  ],
  2: ["condition", "serviceHistory", "accidentHistory", "financeStatus", "location"],
  4: ["price", "priceType"],
  5: ["sellerType", "sellerName", "phone", "email", "contactMethod"],
};

const requiredGenericByStep: Partial<Record<number, Array<keyof CarForm>>> = {
  1: ["itemTitle", "itemBrand", "itemDetail", "itemCondition", "location"],
  4: ["price", "priceType"],
  5: ["sellerType", "sellerName", "phone", "email", "contactMethod"],
};

export function Sell() {
  const { navigate } = useNav();
  const { publishListing } = useMarketplace();
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<Category | null>(null);
  const [form, setForm] = useState<CarForm>(initialCarForm);
  const [photoUrls, setPhotoUrls] = useState<string[]>([]);
  const [submittedTitle, setSubmittedTitle] = useState("");
  const photoCount = photoUrls.length;

  const update = (key: keyof CarForm, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };
  const changeCategory = (nextCategory: Category) => {
    if (category !== nextCategory) setForm((current) => ({ ...current, itemFulfillment: "" }));
    setCategory(nextCategory);
  };

  const title = category === "cars"
    ? [form.year, form.make, form.model, form.variant].filter(Boolean).join(" ")
    : form.itemTitle;
  const previewImageUrl = photoUrls[0];
  const requiredFields = category === "cars" ? requiredByStep[step] ?? [] : requiredGenericByStep[step] ?? [];
  const requiredComplete = requiredFields.every((key) => form[key].trim().length > 0);
  const canNext =
    step === 0
      ? category !== null
      : step === 3
        ? photoCount > 0
        : requiredComplete;

  const next = () => setStep((current) => Math.min(steps.length - 1, current + 1));
  const continueFlow = () => {
    if (step === 6 && category) {
      const listing = publishListing(category, form, photoUrls);
      setSubmittedTitle(listing.title);
    }
    next();
  };
  const back = () => setStep((current) => Math.max(0, current - 1));

  return (
    <div className="pb-20">
      <Section className="pt-12 md:pt-16">
        <BackButton />
        <div className="mb-2 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
          Sell on 321Sold
        </div>
        <h1 style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.02em", fontWeight: 500 }}>
          Create a listing
        </h1>

        <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2">
          {steps.map((label, index) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={
                  "flex size-7 shrink-0 items-center justify-center rounded-full border " +
                  (index < step
                    ? "border-foreground bg-foreground text-background"
                    : index === step
                      ? "border-foreground"
                      : "border-border text-muted-foreground")
                }
                style={{ fontSize: "0.75rem" }}
              >
                {index < step ? <Check className="size-3.5" /> : index + 1}
              </div>
              <span
                className={"whitespace-nowrap " + (index === step ? "text-foreground" : "text-muted-foreground")}
                style={{ fontSize: "0.8125rem" }}
              >
                {label}
              </span>
              {index < steps.length - 1 ? <div className="mx-2 hidden h-px w-8 bg-border md:block" /> : null}
            </div>
          ))}
        </div>
      </Section>

      <Section className="mt-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-border bg-background p-4 sm:p-6 md:rounded-3xl md:p-10">
            {step === 0 ? (
              <CategoryStep category={category} onChange={changeCategory} />
            ) : null}
            {step === 1 ? (
              category === "cars" ? <VehicleStep form={form} update={update} /> : <ItemStep category={category} form={form} update={update} />
            ) : null}
            {step === 2 ? (
              category === "cars" ? <HistoryStep form={form} update={update} /> : <GenericStoryStep category={category} form={form} update={update} />
            ) : null}
            {step === 3 ? <PhotosStep photoCount={photoCount} onChange={setPhotoUrls} form={form} update={update} /> : null}
            {step === 4 ? <PriceStep form={form} update={update} /> : null}
            {step === 5 ? <SellerStep form={form} update={update} /> : null}
            {step === 6 ? <Preview form={form} title={title} image={previewImageUrl} /> : null}
            {step === 7 ? (
              <Published title={submittedTitle} onDashboard={() => navigate({ name: "dashboard" })} />
            ) : null}

            {step < 7 ? (
              <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button variant="ghost" onClick={back} disabled={step === 0} className="w-full rounded-full sm:w-auto">
                  <ArrowLeft className="size-4" /> Back
                </Button>
                <Button
                  onClick={continueFlow}
                  disabled={!canNext}
                  className="min-h-11 w-full rounded-full bg-foreground px-6 text-background hover:bg-foreground/90 sm:w-auto"
                >
                  {step === 6 ? "Publish" : "Continue"} <ArrowRight className="size-4" />
                </Button>
              </div>
            ) : null}
          </div>

          <aside className="hidden lg:block">
            <ListingPreview title={title} category={category} price={form.price} image={previewImageUrl} />
          </aside>
        </div>
      </Section>
    </div>
  );
}

function CategoryStep({
  category,
  onChange,
}: {
  category: Category | null;
  onChange: (category: Category) => void;
}) {
  return (
    <div>
      <h2 style={{ fontSize: "1.25rem", letterSpacing: "-0.01em" }}>Choose a category</h2>
      <p className="mt-2 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
        Choose the inventory type and add the buyer-facing details for a live listing.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {catOptions.map(({ c, icon: Icon, copy }) => {
          const active = category === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => onChange(c)}
              className={
                "flex min-h-24 items-start gap-4 rounded-2xl border p-4 text-left transition sm:p-5 " +
                (active ? "border-foreground bg-muted/50" : "border-border hover:border-foreground/40")
              }
            >
              <Icon className="mt-0.5 size-5" />
              <div>
                <div style={{ fontSize: "0.9375rem" }}>{categoryLabel(c)}</div>
                <div className="mt-0.5 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
                  {copy}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ItemStep({ category, form, update }: FormStepProps & { category: Category | null }) {
  const noun = category === "parts" ? "part" : category === "watches" ? "watch" : "item";
  const detailLabel = category === "parts" ? "Part category" : category === "watches" ? "Reference / model" : "Type";
  const fulfillmentLabel = category === "watches" ? "Set / documents" : "Shipping or pickup";
  const fulfillmentOptions = category === "watches" ? selectOptions.watchDocuments : selectOptions.itemFulfillment;
  return (
    <StepSection title={`${category ? categoryLabel(category) : "Item"} details`} description={`Add the core details buyers need to evaluate this ${noun}.`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Listing title" value={form.itemTitle} onChange={(value) => update("itemTitle", value)} required placeholder={category === "watches" ? "Rolex GMT-Master II" : "BBS LM Wheels"} />
        <TextField label={category === "watches" ? "Brand" : "Brand / maker"} value={form.itemBrand} onChange={(value) => update("itemBrand", value)} required placeholder={category === "watches" ? "Rolex" : "BBS"} />
        <TextField label={detailLabel} value={form.itemDetail} onChange={(value) => update("itemDetail", value)} required placeholder={category === "parts" ? "Wheels" : category === "watches" ? "126710BLNR" : "Helmet"} />
        <SelectField label="Condition" value={form.itemCondition} onChange={(value) => update("itemCondition", value)} options={selectOptions.itemCondition} required />
        {category === "parts" ? (
          <TextField label="Fits vehicle" value={form.itemFit} onChange={(value) => update("itemFit", value)} placeholder="Porsche 991.2 GT3" />
        ) : null}
        {category !== "watches" ? (
          <TextField label="Material" value={form.itemMaterial} onChange={(value) => update("itemMaterial", value)} placeholder="Titanium, leather, steel" />
        ) : null}
        <TextField label="Location" value={form.location} onChange={(value) => update("location", value)} required placeholder="Dubai, UAE" />
        <SelectField label={fulfillmentLabel} value={form.itemFulfillment} onChange={(value) => update("itemFulfillment", value)} options={fulfillmentOptions} />
      </div>
    </StepSection>
  );
}

function GenericStoryStep({ category, form, update }: FormStepProps & { category: Category | null }) {
  return (
    <StepSection title="Description and notes" description={`Describe condition, provenance, inclusions, and anything a ${category ? categoryLabel(category).toLowerCase() : "buyer"} buyer should know.`}>
      <TextAreaField label="Description" value={form.description} onChange={(value) => update("description", value)} placeholder="Describe condition, ownership, documents, included items, and any flaws." />
    </StepSection>
  );
}

function VehicleStep({ form, update }: FormStepProps) {
  return (
    <StepSection title="Vehicle details" description="Add the vehicle information buyers need to evaluate the listing.">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Make" value={form.make} onChange={(value) => update("make", value)} required placeholder="Porsche" />
        <TextField label="Model" value={form.model} onChange={(value) => update("model", value)} required placeholder="911" />
        <TextField label="Variant / trim" value={form.variant} onChange={(value) => update("variant", value)} placeholder="Carrera 4S" />
        <TextField label="Year" value={form.year} onChange={(value) => update("year", value)} required type="number" placeholder="2022" />
        <SelectField label="Body style" value={form.bodyStyle} onChange={(value) => update("bodyStyle", value)} options={selectOptions.bodyStyle} required />
        <TextField label="Exterior color" value={form.exteriorColor} onChange={(value) => update("exteriorColor", value)} required placeholder="Guards Red" />
        <TextField label="Interior color" value={form.interiorColor} onChange={(value) => update("interiorColor", value)} placeholder="Black leather" />
        <SelectField label="Vehicle specification" value={form.specification} onChange={(value) => update("specification", value)} options={selectOptions.specification} required />
        <TextField label="Mileage (km)" value={form.mileage} onChange={(value) => update("mileage", value)} required type="number" placeholder="13500" />
        <SelectField label="Transmission" value={form.transmission} onChange={(value) => update("transmission", value)} options={selectOptions.transmission} required />
        <SelectField label="Fuel type" value={form.fuelType} onChange={(value) => update("fuelType", value)} options={selectOptions.fuelType} required />
        <TextField label="Engine size" value={form.engineSize} onChange={(value) => update("engineSize", value)} placeholder="3.0L" />
        <TextField label="Drive type" value={form.driveType} onChange={(value) => update("driveType", value)} placeholder="Rear-wheel drive" />
        <TextField label="Number of keys" value={form.keys} onChange={(value) => update("keys", value)} type="number" placeholder="2" />
        <TextField label="VIN / chassis number" value={form.vin} onChange={(value) => update("vin", value)} placeholder="Kept private" hint="Stored privately and never shown publicly." />
      </div>
    </StepSection>
  );
}

function HistoryStep({ form, update }: FormStepProps) {
  return (
    <StepSection title="Condition and history" description="Be accurate. Buyers contact the seller directly and 321Sold does not inspect vehicles.">
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label="Condition" value={form.condition} onChange={(value) => update("condition", value)} options={selectOptions.condition} required />
        <SelectField label="Service history" value={form.serviceHistory} onChange={(value) => update("serviceHistory", value)} options={selectOptions.serviceHistory} required />
        <SelectField label="Accident history" value={form.accidentHistory} onChange={(value) => update("accidentHistory", value)} options={selectOptions.accidentHistory} required />
        <SelectField label="Finance status" value={form.financeStatus} onChange={(value) => update("financeStatus", value)} options={selectOptions.financeStatus} required />
        <TextField label="Warranty" value={form.warranty} onChange={(value) => update("warranty", value)} placeholder="Factory warranty until 2027" />
        <TextField label="Registration expiry" value={form.registrationExpiry} onChange={(value) => update("registrationExpiry", value)} type="month" />
        <TextField label="Location" value={form.location} onChange={(value) => update("location", value)} required placeholder="Dubai, UAE" />
        <TextField label="Modifications" value={form.modifications} onChange={(value) => update("modifications", value)} placeholder="List modifications, if any" />
      </div>
      <TextAreaField label="Description" value={form.description} onChange={(value) => update("description", value)} placeholder="Describe ownership, maintenance, condition, notable options, and anything a buyer should know." />
    </StepSection>
  );
}

function PhotosStep({
  photoCount,
  onChange,
  form,
  update,
}: FormStepProps & { photoCount: number; onChange: (urls: string[]) => void }) {
  return (
    <StepSection title="Photos and video" description="At least one photo is required. Up to 30 high-resolution photos are supported.">
      <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/40 p-4 text-center hover:border-foreground/40 sm:aspect-[16/9]">
        <Upload className="size-6 text-muted-foreground" />
        <span style={{ fontSize: "0.9375rem" }}>{photoCount ? `${photoCount} photo${photoCount === 1 ? "" : "s"} selected` : "Choose photos"}</span>
        <span className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
          JPG, PNG, or WebP
        </span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="sr-only"
          onChange={async (event) => onChange(await readPhotoFiles(event.target.files))}
        />
      </label>
      <TextField label="Video URL" value={form.videoUrl} onChange={(value) => update("videoUrl", value)} type="url" placeholder="YouTube or Vimeo link" />
    </StepSection>
  );
}

function PriceStep({ form, update }: FormStepProps) {
  return (
    <StepSection title="Price" description="321Sold connects buyers and sellers directly and does not handle the transaction in Phase 1.">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Asking price (AED)" value={form.price} onChange={(value) => update("price", value)} required type="number" placeholder="522000" />
        <SelectField label="Price type" value={form.priceType} onChange={(value) => update("priceType", value)} options={selectOptions.priceType} required />
      </div>
    </StepSection>
  );
}

function SellerStep({ form, update }: FormStepProps) {
  return (
    <StepSection title="Seller and contact" description="These details let buyers contact you directly about the listing.">
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label="Seller type" value={form.sellerType} onChange={(value) => update("sellerType", value)} options={selectOptions.sellerType} required />
        <TextField label="Seller name" value={form.sellerName} onChange={(value) => update("sellerName", value)} required placeholder="Your name or dealership" />
        <TextField label="Phone number" value={form.phone} onChange={(value) => update("phone", value)} required type="tel" placeholder="+971 50 123 4567" />
        <TextField label="Email" value={form.email} onChange={(value) => update("email", value)} required type="email" placeholder="seller@example.com" />
        <SelectField label="Preferred contact method" value={form.contactMethod} onChange={(value) => update("contactMethod", value)} options={selectOptions.contactMethod} required />
      </div>
    </StepSection>
  );
}

function Preview({ form, title, image }: { form: CarForm; title: string; image?: string }) {
  return (
    <StepSection title="Review your listing" description="Confirm the details before publishing live.">
      <div className="overflow-hidden rounded-2xl border border-border">
        <div className="aspect-[16/9] bg-muted">
          <PreviewImage src={image} alt={title || "Listing preview"} />
        </div>
        <div className="p-4 sm:p-5">
          <div style={{ fontSize: "1.125rem" }}>{title}</div>
          <div className="mt-1 text-muted-foreground" style={{ fontSize: "0.875rem" }}>
            {[form.mileage ? `${Number(form.mileage).toLocaleString("en-AE")} km` : "", form.transmission || form.itemDetail, form.location].filter(Boolean).join(" · ")}
          </div>
          <div className="mt-3" style={{ fontSize: "1.25rem" }}>{formatPrice(Number(form.price))}</div>
          <p className="mt-5 text-muted-foreground" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>
            {form.description}
          </p>
        </div>
      </div>
    </StepSection>
  );
}

function Published({ title, onDashboard }: { title: string; onDashboard: () => void }) {
  return (
    <div className="py-10 text-center">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-foreground text-background">
        <Check className="size-6" />
      </div>
      <h2 className="mt-5" style={{ fontSize: "1.375rem", letterSpacing: "-0.01em" }}>Listing published</h2>
      <p className="mx-auto mt-2 max-w-sm text-muted-foreground" style={{ fontSize: "0.9375rem" }}>
        {title || "Your listing"} is live and ready for direct buyer enquiries.
      </p>
      <Button onClick={onDashboard} className="mt-6 h-11 w-full rounded-full bg-foreground px-6 text-background hover:bg-foreground/90 sm:w-auto">
        Go to dashboard
      </Button>
    </div>
  );
}

function ListingPreview({
  title,
  category,
  price,
  image,
}: {
  title: string;
  category: Category | null;
  price: string;
  image?: string;
}) {
  return (
    <div className="sticky top-36 rounded-3xl border border-border bg-muted/40 p-6">
      <div className="text-muted-foreground" style={{ fontSize: "0.75rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        Live preview
      </div>
      <div className="mt-3 aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
        <PreviewImage src={image} alt={title || "Listing preview"} />
      </div>
      <div className="mt-4" style={{ fontSize: "0.9375rem" }}>{title || "Year, make and model"}</div>
      <div className="mt-1 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
        {category ? categoryLabel(category) : "Pick a category"}
      </div>
      <div className="mt-3" style={{ fontSize: "1.0625rem" }}>{price ? formatPrice(Number(price)) : "AED -"}</div>
    </div>
  );
}

function PreviewImage({ src, alt }: { src?: string; alt: string }) {
  if (!src) return <PhotoPlaceholder />;

  return (
    <ImageWithFallback
      src={src}
      alt={alt}
      className="size-full object-cover"
    />
  );
}

function PhotoPlaceholder() {
  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-3 bg-muted text-center text-muted-foreground">
      <Upload className="size-6" />
      <span style={{ fontSize: "0.875rem" }}>Photos will appear here</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 text-[0.5rem] font-medium uppercase leading-none tracking-[0.12em] text-muted-foreground/70 sm:text-[0.625rem]"
      >
        321SOLD
      </span>
    </div>
  );
}

type FormStepProps = {
  form: CarForm;
  update: (key: keyof CarForm, value: string) => void;
};

function StepSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 style={{ fontSize: "1.25rem", letterSpacing: "-0.01em" }}>{title}</h2>
        <p className="mt-2 text-muted-foreground" style={{ fontSize: "0.875rem" }}>{description}</p>
      </div>
      {children}
    </div>
  );
}

function FieldLabel({ label, required }: { label: string; required?: boolean }) {
  return (
    <span className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
      {label}{required ? <span className="text-destructive" aria-hidden="true"> *</span> : null}
    </span>
  );
}

function TextField({
  label,
  value,
  onChange,
  required,
  hint,
  ...inputProps
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  hint?: string;
} & Omit<React.ComponentProps<"input">, "value" | "onChange" | "required">) {
  return (
    <label className="block">
      <FieldLabel label={label} required={required} />
      <Input
        {...inputProps}
        value={value}
        required={required}
        aria-required={required}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-12 rounded-xl bg-background"
      />
      {hint ? <span className="mt-1.5 block text-muted-foreground" style={{ fontSize: "0.75rem" }}>{hint}</span> : null}
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <FieldLabel label={label} required={required} />
      <Textarea
        value={value}
        required={required}
        aria-required={required}
        onChange={(event) => onChange(event.target.value)}
        rows={7}
        placeholder={placeholder}
        className="mt-2 rounded-xl bg-background"
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="block">
      <FieldLabel label={label} required={required} />
      <Select value={value} onValueChange={onChange} required={required}>
        <SelectTrigger className="mt-2 h-12 rounded-xl bg-background" aria-required={required}>
          <SelectValue placeholder={`Select ${label.toLowerCase()}`} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
        </SelectContent>
      </Select>
    </label>
  );
}

async function readPhotoFiles(fileList: FileList | null) {
  const files = Array.from(fileList ?? []).slice(0, 30);
  return Promise.all(files.map(readPhotoFile));
}

function readPhotoFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("Unable to read image"));
    reader.readAsDataURL(file);
  });
}
