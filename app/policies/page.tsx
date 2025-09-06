import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Policies() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Policies</h1>
          <p className="text-muted-foreground">
            Manage company policies and compliance requirements
          </p>
        </div>
        <Button>Create Policy</Button>
      </div>

      {/* Policy Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Policies
                </p>
                <p className="text-3xl font-bold">24</p>
              </div>
              <div className="text-2xl">📋</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Active
                </p>
                <p className="text-3xl font-bold text-green-600">21</p>
              </div>
              <div className="text-2xl">✅</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Under Review
                </p>
                <p className="text-3xl font-bold text-orange-600">2</p>
              </div>
              <div className="text-2xl">🔍</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Compliance Rate
                </p>
                <p className="text-3xl font-bold">98%</p>
              </div>
              <div className="text-2xl">🛡️</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Policy Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              🏢 Workplace Policies
              <Badge variant="secondary">8 policies</Badge>
            </CardTitle>
            <CardDescription>
              General workplace conduct and procedures
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Code of Conduct</span>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Attendance Policy</span>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Dress Code</span>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Remote Work</span>
                <Badge variant="secondary">Under Review</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              🛡️ Safety & Security
              <Badge variant="secondary">6 policies</Badge>
            </CardTitle>
            <CardDescription>
              Health, safety, and security protocols
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Safety Procedures</span>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Emergency Protocols</span>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Data Security</span>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Equipment Usage</span>
                <Badge>Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              ⚖️ Compliance & Legal
              <Badge variant="secondary">10 policies</Badge>
            </CardTitle>
            <CardDescription>
              Legal compliance and regulatory requirements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">GDPR Compliance</span>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Equal Opportunity</span>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Anti-Harassment</span>
                <Badge>Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Financial Reporting</span>
                <Badge variant="secondary">Under Review</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Updates and Compliance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Policy Updates</CardTitle>
            <CardDescription>
              Latest changes and revisions to company policies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Remote Work Policy</p>
                  <p className="text-sm text-muted-foreground">
                    Updated hybrid work guidelines and requirements
                  </p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary">Revision 2.1</Badge>
                    <Badge variant="outline">Effective Jan 1</Badge>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  View
                </Button>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Data Security Policy</p>
                  <p className="text-sm text-muted-foreground">
                    Enhanced cybersecurity measures and protocols
                  </p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary">Revision 1.3</Badge>
                    <Badge>Active</Badge>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  View
                </Button>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Attendance Policy</p>
                  <p className="text-sm text-muted-foreground">
                    Clarified flexible scheduling options
                  </p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary">Revision 1.2</Badge>
                    <Badge>Active</Badge>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  View
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance Dashboard</CardTitle>
            <CardDescription>
              Monitor policy compliance across the organization
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">
                    Safety Training Completion
                  </span>
                  <span className="text-sm">95%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: "95%" }}
                  ></div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  142 of 150 employees
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">
                    Code of Conduct Acknowledgment
                  </span>
                  <span className="text-sm">100%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: "100%" }}
                  ></div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  All employees signed
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">
                    Data Security Certification
                  </span>
                  <span className="text-sm">87%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-500 h-2 rounded-full"
                    style={{ width: "87%" }}
                  ></div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  131 of 150 employees
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
