

import Button from "@/components/common/Button"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Link } from "react-router-dom"

export function PopOver() {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button className="bg-Secondary py-2.5 px-6">
                    Sign Up / Log In
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-60">
                <div className="grid gap-4">
                    <div className="gap-3 items-center flex flex-col">
                        <Link to={'/signin'}>
                            <Button className="border py-2.5 px-6">
                                Log In
                            </Button>
                        </Link>
                        <Link to={'/signup-buyer'}>
                            <Button className="border py-2.5 px-6">
                                Sign Up As Buyer
                            </Button>
                        </Link>
                        <Link to={'/signup-seller'}>
                            <Button className="border py-2.5 px-6">
                                Sign Up As Seller
                            </Button>
                        </Link>

                    </div>

                </div>
            </PopoverContent>
        </Popover>
    )
}
