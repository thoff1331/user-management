import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { UserType } from "../api/types";
import { useCreateUser } from "../api/users";

// Zod schema = validation + inferred type.
const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Must be a valid email"),
  role: z.nativeEnum(UserType),
  phone: z
    .string()
    .regex(/^\d{3}-\d{3}-\d{4}$/, "Phone must be in format 123-456-7890")
    .or(z.literal("")),
});
type FormValues = z.infer<typeof schema>;

export function CreateUserForm() {
  const createUser = useCreateUser();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", role: UserType.Patient },
    mode: "all",
  });

  const onSubmit = (values: FormValues) => {
    createUser.mutate(values, { onSuccess: () => reset() });
  };

  console.log("isValid:", isValid, "errors:", errors);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{ display: "grid", gap: 12, maxWidth: 340 }}
    >
      <h2 style={{ margin: 0, fontSize: 18 }}>Add a user</h2>
      <label style={lbl}>
        Name
        <input
          {...register("name")}
          style={inp}
          placeholder="Enter your name"
        />
        {errors.name && <span style={err}>{errors.name.message}</span>}
      </label>
      <label style={lbl}>
        Email
        <input
          {...register("email")}
          style={inp}
          placeholder="Enter your email"
        />
        {errors.email && <span style={err}>{errors.email.message}</span>}
      </label>
      <label style={lbl}>
        Phone
        <input {...register("phone")} style={inp} placeholder="123-456-7890" />
        {errors.phone && <span style={err}>{errors.phone.message}</span>}
      </label>
      <label style={lbl}>
        Role
        <select {...register("role")} style={inp}>
          {Object.values(UserType).map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        disabled={createUser.isPending || !isValid}
        style={{
          ...btn,
          ...(createUser.isPending || !isValid ? btnDisabled : {}),
        }}
      >
        {createUser.isPending ? "Saving…" : "Create user"}
      </button>
    </form>
  );
}

const lbl: React.CSSProperties = {
  display: "grid",
  gap: 4,
  fontSize: 14,
  fontWeight: 600,
};
const inp: React.CSSProperties = {
  padding: "8px 10px",
  borderRadius: 6,
  border: "1px solid #ccc",
  fontSize: 14,
};
const btn: React.CSSProperties = {
  padding: "10px 14px",
  borderRadius: 6,
  border: "none",
  background: "#1f7a5c",
  color: "white",
  fontWeight: 600,
  cursor: "pointer",
};
const btnDisabled: React.CSSProperties = {
  background: "#ccc",
  cursor: "not-allowed",
  opacity: 0.6,
};
const err: React.CSSProperties = {
  color: "#c0392b",
  fontWeight: 400,
  fontSize: 13,
};
