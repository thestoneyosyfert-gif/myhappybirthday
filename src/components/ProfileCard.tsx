
import { Profile } from '@/types/profile';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Calendar, Ruler, Weight } from 'lucide-react';

interface ProfileCardProps {
  profile: Profile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const socialLinks = Object.entries(profile.socialHandles).filter(
    ([_, value]) => value
  );

  return (
    <Card className="w-full hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <User className="w-5 h-5" />
          {profile.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">
              {new Date(profile.birthDate).toLocaleDateString('ar-SA')} ({calculateAge(profile.birthDate)} سنة)
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Ruler className="w-4 h-4" />
            <span className="text-sm">{profile.height} سم</span>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Weight className="w-4 h-4" />
            <span className="text-sm">{profile.weight} كجم</span>
          </div>
        </div>

        {socialLinks.length > 0 && (
          <div className="pt-4 border-t border-border">
            <h4 className="text-sm font-semibold mb-2 text-foreground">حسابات التواصل الاجتماعي:</h4>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map(([platform, handle]) => (
                <span
                  key={platform}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground"
                >
                  {platform}: {handle}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="text-xs text-muted-foreground pt-2">
          نُشر في: {new Date(profile.createdAt).toLocaleString('ar-SA')}
        </div>
      </CardContent>
    </Card>
  );
}