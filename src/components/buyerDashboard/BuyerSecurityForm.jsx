// SecurityForm.jsx
import { useForm } from "react-hook-form";

export default function BuyerSecurityForm() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log("Security form data:", data);
        // Handle update password logic here
        reset();
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
            <div>
                <label className="block text-sm font-medium mb-1">
                    Current Password
                </label>
                <input
                    type="password"
                    {...register("currentPassword", { required: "Current password is required" })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.currentPassword && (
                    <p className="text-red-500 text-sm mt-1">{errors.currentPassword.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">New Password</label>
                <input
                    type="password"
                    {...register("newPassword", {
                        required: "New password is required",
                        minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                        },
                    })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.newPassword && (
                    <p className="text-red-500 text-sm mt-1">{errors.newPassword.message}</p>
                )}
            </div>

            <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">
                    Confirm New Password
                </label>
                <input
                    type="password"
                    {...register("confirmPassword", {
                        required: "Please confirm your password",
                        validate: (value, formValues) =>
                            value === formValues.newPassword || "Passwords do not match",
                    })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
                )}
            </div>

            <div className="sm:col-span-2 flex justify-center gap-4">
                <button
                    type="button"
                    onClick={() => reset()}
                    className="border border-blue-800 text-blue-800 px-6 py-2 rounded"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="bg-[#015289] text-white px-6 py-2 rounded"
                >
                    Update
                </button>
            </div>
        </form>
    );
}
