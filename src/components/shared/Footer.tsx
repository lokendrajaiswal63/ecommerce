import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-muted/50 border-t py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-bold text-lg mb-4 text-primary">TrustCart</h3>
                        <p className="text-sm text-muted-foreground">
                            Building trust in e-commerce with transparency and verification.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3">Shop</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/?category=electronics" className="hover:text-primary">Electronics</Link></li>
                            <li><Link href="/?category=fashion" className="hover:text-primary">Fashion</Link></li>
                            <li><Link href="/?category=groceries" className="hover:text-primary">Groceries</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3">Support</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="#" className="hover:text-primary">Help Center</Link></li>
                            <li><Link href="#" className="hover:text-primary">Returns</Link></li>
                            <li><Link href="#" className="hover:text-primary">Trust Score Explained</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} TrustCart. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
