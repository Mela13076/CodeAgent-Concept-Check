import Link from "next/link";
import Image from "next/image"
import NavItems from "./NavItems"

const Navbar = () => {
  return (
    <nav className="navbar flex flex-row gap-7 justify-between items-center px-6">
        <Link href="/quiz-form" >
            <div className="flex items-center gap-2.5 cursor-pointer">
                <Image src="/CodeAgentLogo.png" alt="Logo" width={46} height={44} />
                <h3 className="text-md font-bold">Concept Check</h3>
            </div>
        
        </Link>
        <div className="flex items-end gap-8">
            <NavItems />
            {/* <p>Sign In</p> */}
        </div>
    
    </nav>
  )
}

export default Navbar
