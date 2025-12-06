import Link from "next/link";

export default function Navbar() {

    return (
        <div className="flex items-center justify-between p-3">
            <div className="font-bold ml-90">Notes App</div>
            <div className="flex justify-end space-x-4 mr-15">
                <Link href='/' className="hover:font-medium">Home</Link>
                <Link href='/notes' className="hover:font-medium">Notes</Link>
            </div>
        </div>
    )
}