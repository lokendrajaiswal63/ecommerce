'use client';

import { ShieldCheck, Lock, CreditCard, Award } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/useTranslation';

export function TrustBanner() {
    const { t } = useTranslation();

    return (
        <div className="w-full bg-secondary/30 border-y py-3">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap justify-center md:justify-between gap-4 text-xs md:text-sm text-foreground/80 font-medium">
                    <div className="flex items-center gap-2">
                        <Lock className="h-4 w-4 text-primary" />
                        <span>{t('securePayments')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-primary" />
                        <span>{t('trustedChoice')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-primary" />
                        <span>{t('securePayments')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-primary" />
                        <span>{t('verifiedReviews')}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
