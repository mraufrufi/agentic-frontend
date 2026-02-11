/**
 * Tasks Page
 * Task management and monitoring
 */

'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardBody, CardFooter } from '@/components/Common/Card';
import { StatusBadge, PriorityBadge } from '@/components/Common/Badge';
import { Button } from '@/components/Common/Button';
import { LoadingSpinner, SkeletonLoaders } from '@/components/Common/Loading';
import { useTasks, useCreateTask } from '@/hooks';
import { useAppStore } from '@/stores/appStore';
import { formatDistanceToNow } from 'date-fns';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function TasksPage() {
  const { tasks, tasksLoading } = useTasks();
  const { createTask, loading: createLoading } = useCreateTask();
  const { showNotification, setSelectedTask } = useAppStore();
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<1 | 2 | 3 | 4>(2);  // 1=LOW, 2=NORMAL, 3=HIGH, 4=URGENT
  const [filter, setFilter] = useState('all');

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTask(description, priority);
      setDescription('');
      setPriority(2);
      showNotification('Task created successfully', 'success');
    } catch (error) {
      showNotification('Failed to create task', 'error');
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    running: tasks.filter(t => t.status === 'running').length,
    failed: tasks.filter(t => t.status === 'failed').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tasks</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Create and monitor your workflow tasks
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardBody>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Total Tasks</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
              {stats.total}
            </p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Completed</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">
              {stats.completed}
            </p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Running</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">
              {stats.running}
            </p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Failed</p>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-2">
              {stats.failed}
            </p>
          </CardBody>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create Task Form */}
        <Card className="lg:col-span-1">
          <CardHeader title="Create Task" />
          <form onSubmit={handleCreateTask}>
            <CardBody className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Task description..."
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(Number(e.target.value) as 1 | 2 | 3 | 4)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value={1}>Low</option>
                  <option value={2}>Normal</option>
                  <option value={3}>High</option>
                  <option value={4}>Urgent</option>
                </select>
              </div>
            </CardBody>
            <CardFooter>
              <Button
                type="submit"
                loading={createLoading}
                icon={<PlusIcon className="w-4 h-4" />}
                className="w-full justify-center"
              >
                Create Task
              </Button>
            </CardFooter>
          </form>
        </Card>

        {/* Tasks List */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Tasks"
            action={
              <div className="flex gap-2">
                {['all', 'running', 'completed', 'failed'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                      filter === status
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            }
          />
          <CardBody>
            {tasksLoading ? (
              <SkeletonLoaders count={5} className="w-full" />
            ) : filteredTasks.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                No tasks found
              </p>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => setSelectedTask(task)}
                    className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                        {task.description.substring(0, 50)}
                        {task.description.length > 50 ? '...' : ''}
                      </h4>
                      <StatusBadge status={task.status as any} />
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                      {task.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <PriorityBadge
                        priority={task.priority as any}
                      />
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDistanceToNow(new Date(task.created_at), { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
