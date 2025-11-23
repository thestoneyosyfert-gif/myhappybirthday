
import { useState } from 'react';
import { Profile, ProfileFormData } from '@/types/profile';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ProfileFormProps {
  onSubmit: (profile: Profile) => void;
}

export function ProfileForm({ onSubmit }: ProfileFormProps) {
  const [formData, setFormData] = useState<ProfileFormData>({
    name: '',
    birthDate: '',
    height: '',
    weight: '',
    facebook: '',
    twitter: '',
    instagram: '',
    tiktok: '',
    youtube: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const profile: Profile = {
      id: crypto.randomUUID(),
      name: formData.name,
      birthDate: formData.birthDate,
      height: parseFloat(formData.height),
      weight: parseFloat(formData.weight),
      socialHandles: {
        facebook: formData.facebook || undefined,
        twitter: formData.twitter || undefined,
        instagram: formData.instagram || undefined,
        tiktok: formData.tiktok || undefined,
        youtube: formData.youtube || undefined,
      },
      createdAt: new Date().toISOString(),
    };

    onSubmit(profile);
    
    // Reset form
    setFormData({
      name: '',
      birthDate: '',
      height: '',
      weight: '',
      facebook: '',
      twitter: '',
      instagram: '',
      tiktok: '',
      youtube: '',
    });
  };

  const handleChange = (field: keyof ProfileFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>شارك معلوماتك الشخصية</CardTitle>
        <CardDescription>أضف معلوماتك وحساباتك على مواقع التواصل الاجتماعي</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">الاسم *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={handleChange('name')}
              required
              placeholder="أدخل اسمك"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="birthDate">تاريخ الميلاد *</Label>
            <Input
              id="birthDate"
              type="date"
              value={formData.birthDate}
              onChange={handleChange('birthDate')}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="height">الطول (سم) *</Label>
              <Input
                id="height"
                type="number"
                value={formData.height}
                onChange={handleChange('height')}
                required
                placeholder="170"
                min="0"
                step="0.1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">الوزن (كجم) *</Label>
              <Input
                id="weight"
                type="number"
                value={formData.weight}
                onChange={handleChange('weight')}
                required
                placeholder="70"
                min="0"
                step="0.1"
              />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="text-lg font-semibold text-foreground">حسابات التواصل الاجتماعي</h3>
            
            <div className="space-y-2">
              <Label htmlFor="facebook">Facebook</Label>
              <Input
                id="facebook"
                value={formData.facebook}
                onChange={handleChange('facebook')}
                placeholder="اسم المستخدم أو الرابط"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="twitter">Twitter / X</Label>
              <Input
                id="twitter"
                value={formData.twitter}
                onChange={handleChange('twitter')}
                placeholder="اسم المستخدم أو الرابط"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="instagram">Instagram</Label>
              <Input
                id="instagram"
                value={formData.instagram}
                onChange={handleChange('instagram')}
                placeholder="اسم المستخدم أو الرابط"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tiktok">TikTok</Label>
              <Input
                id="tiktok"
                value={formData.tiktok}
                onChange={handleChange('tiktok')}
                placeholder="اسم المستخدم أو الرابط"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="youtube">YouTube</Label>
              <Input
                id="youtube"
                value={formData.youtube}
                onChange={handleChange('youtube')}
                placeholder="اسم القناة أو الرابط"
              />
            </div>
          </div>

          <Button type="submit" className="w-full">
            نشر الملف الشخصي
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}