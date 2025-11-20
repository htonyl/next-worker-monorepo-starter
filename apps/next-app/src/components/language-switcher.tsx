"use client";

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';

const languages = [
	{ code: 'en', name: 'English', nativeName: 'English' },
	{ code: 'zh', name: 'Chinese', nativeName: '中文' },
];

export function LanguageSwitcher() {
	const locale = useLocale();
	const router = useRouter();
	const pathname = usePathname();

	const switchLanguage = (newLocale: string) => {
		// Remove the current locale from the pathname if it exists
		const pathnameWithoutLocale = pathname.replace(`/${locale}`, '');
		const newPath = `/${newLocale}${pathnameWithoutLocale}`;
		router.push(newPath);
	};

	const currentLanguage = languages.find((lang) => lang.code === locale);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size="icon" className="h-8 w-8">
					<Globe className="h-4 w-4" />
					<span className="sr-only">Switch language</span>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				{languages.map((language) => (
					<DropdownMenuItem
						key={language.code}
						onClick={() => switchLanguage(language.code)}
						className={locale === language.code ? 'bg-accent' : ''}
					>
						<span className="flex items-center gap-2">
							<span>{language.nativeName}</span>
							{locale === language.code && (
								<span className="text-xs text-muted-foreground">✓</span>
							)}
						</span>
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

