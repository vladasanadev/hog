import Card from '../ui/Card';
import Button from '../ui/Button';
import { HogAgent } from '@/types';

interface AgentCardProps {
  agent: HogAgent;
  onTrain?: () => void;
  onToggle?: () => void;
}

export default function AgentCard({ agent, onTrain, onToggle }: AgentCardProps) {
  return (
    <Card
      title={agent.name}
      icon="🐷"
      description={`${agent.personality.tone} • ${agent.personality.engagementStyle} engagement`}
    >
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Interests</h4>
          <div className="flex flex-wrap gap-2">
            {agent.personality.interests.map((interest, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Status</h4>
          <div className="flex items-center space-x-2">
            <span
              className={`h-3 w-3 rounded-full ${
                agent.isActive ? 'bg-green-500' : 'bg-gray-400'
              }`}
            />
            <span className="text-sm text-gray-600">
              {agent.isActive ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Training Data</h4>
          <p className="text-sm text-gray-600">{agent.trainingData.length} samples</p>
        </div>

        <div className="flex space-x-3 pt-4">
          <Button onClick={onTrain} variant="primary" size="sm" className="flex-1">
            Train Agent
          </Button>
          <Button onClick={onToggle} variant="outline" size="sm" className="flex-1">
            {agent.isActive ? 'Deactivate' : 'Activate'}
          </Button>
        </div>
      </div>
    </Card>
  );
}

