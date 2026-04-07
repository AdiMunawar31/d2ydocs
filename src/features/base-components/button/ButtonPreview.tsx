import { Button } from '@/components/ui/base/button';
import { ArrowRight, Download, Heart, Loader2 } from 'lucide-react';

export function ButtonPreview() {
  return (
    <div className="space-y-8">
      {/* Variants */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Variants</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="filled">Filled</Button>
          <Button variant="outlined">Outlined</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="link">Link</Button>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Sizes</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="xl">Extra Large</Button>
        </div>
      </div>

      {/* Colors */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Colors</p>
        <div className="flex flex-wrap gap-3">
          <Button color="primary">Primary</Button>
          <Button color="secondary">Secondary</Button>
          <Button color="error">Error</Button>
          <Button color="tertiary">Tertiary</Button>
        </div>
      </div>

      {/* With icons */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">With Icons</p>
        <div className="flex flex-wrap gap-3">
          <Button leftIcon={<Heart size={16} />}>Like</Button>
          <Button rightIcon={<ArrowRight size={16} />}>Continue</Button>
          <Button leftIcon={<Download size={16} />} variant="outlined">Download</Button>
        </div>
      </div>

      {/* States */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">States</p>
        <div className="flex flex-wrap gap-3">
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button fullWidth variant="soft">Full Width</Button>
        </div>
      </div>
    </div>
  );
}
