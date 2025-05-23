// EditProfileForm.jsx
import { useForm } from "react-hook-form";

export default function EditProfileForm({ setEditMode }) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: "John Doe",
            address: "78582 East Road",
            email: "john@example.com",
            phone: "+91XXXXXXXXXX",
        },
    });

    const onSubmit = (data) => {
        console.log("Updated profile data:", data);
        // Handle update logic here
        setEditMode(false);
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
            <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                    type="text"
                    {...register("name", { required: "Name is required" })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Address</label>
                <input
                    type="text"
                    {...register("address", { required: "Address is required" })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.address && (
                    <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                    type="email"
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /\S+@\S+\.\S+/,
                            message: "Invalid email address",
                        },
                    })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Phone Number</label>
                <input
                    type="text"
                    {...register("phone", {
                        required: "Phone number is required",
                        
                    })}
                    className="w-full border rounded px-3 py-2"
                />
                {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
            </div>

            <div className="sm:col-span-2 flex justify-center gap-4">
                <button
                    type="button"
                    onClick={() => setEditMode(false)}
                    className="border border-blue-800 text-blue-800 px-6 py-2 rounded"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="bg-[#015289] text-white px-6 py-2 rounded"
                >
                    Save Changes
                </button>
            </div>
        </form>
    );
}
