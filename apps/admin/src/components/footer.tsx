import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container max-w-[1280px] mx-auto px-6 py-12">
        {/* Navigation Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-3">Procedures</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:underline">Face</Link></li>
              <li><Link href="#" className="hover:underline">Body</Link></li>
              <li><Link href="#" className="hover:underline">Skin</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Find a Provider</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:underline">Tokyo</Link></li>
              <li><Link href="#" className="hover:underline">Osaka</Link></li>
              <li><Link href="#" className="hover:underline">Fukuoka</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Community</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:underline">Reviews</Link></li>
              <li><Link href="#" className="hover:underline">Q&A</Link></li>
              <li><Link href="#" className="hover:underline">Photos</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">About</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:underline">About Us</Link></li>
              <li><Link href="#" className="hover:underline">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:underline">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:underline">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 RealSelf JP. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:underline">日本語</Link>
            <Link href="#" className="hover:underline">English</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
