import toast from "react-hot-toast";

export const confirmToast = ({ message, onConfirm, confirmText = "Yes", cancelText = "Cancel" }) => {
    toast.custom((t) => (
        <div className="bg-white p-4 rounded shadow-md border w-72 flex flex-col gap-3">
            <div className="text-sm font-medium">{message}</div>
            <div className="flex justify-end gap-2">
                <button
                    onClick={() => toast.dismiss(t.id)}
                    className="px-3 py-1 text-sm border rounded hover:bg-gray-100"
                >
                    {cancelText}
                </button>
                <button
                    onClick={async () => {
                        toast.dismiss(t.id);
                        await onConfirm?.();
                    }}
                    className="px-3 py-1 text-sm text-white bg-red-600 hover:bg-red-700 rounded"
                >
                    {confirmText}
                </button>
            </div>
        </div>
    ));
};
