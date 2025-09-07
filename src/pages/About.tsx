import React from 'react';
import { Target, Users, Shield, TrendingUp, Eye, Brain, Zap, Globe } from 'lucide-react';

const About: React.FC = () => {
  const goals = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Public Safety Enhancement',
      description: 'Protect communities by providing early warning systems for crowd-related incidents and emergencies.'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Intelligent Crowd Control',
      description: 'Enable proactive crowd management through real-time density monitoring and predictive analytics.'
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: 'Advanced AI Technology',
      description: 'Leverage cutting-edge machine learning algorithms for accurate and reliable crowd estimation.'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Real-time Response',
      description: 'Provide instant alerts and actionable insights to enable rapid response to critical situations.'
    }
  ];

  const timeline = [
    {
      year: '2020',
      title: 'Project Inception',
      description: 'Initial research and development began with focus on computer vision and crowd analysis algorithms.'
    },
    {
      year: '2021',
      title: 'AI Model Development',
      description: 'Advanced machine learning models were developed and trained on extensive crowd datasets.'
    },
    {
      year: '2022',
      title: 'Beta Testing Phase',
      description: 'Successful pilot programs conducted with major event organizers and security agencies.'
    },
    {
      year: '2023',
      title: 'Full Platform Launch',
      description: 'Commercial launch with comprehensive features including real-time monitoring and analytics.'
    },
    {
      year: '2024',
      title: 'Global Expansion',
      description: 'Platform now serves organizations worldwide with enhanced AI capabilities and performance.'
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full text-blue-700 text-sm font-medium mb-8">
            <Eye className="h-4 w-4 mr-2" />
            About Our Mission
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Revolutionizing Public Safety with
            <span className="text-blue-600"> AI Technology</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We are dedicated to creating safer public spaces through innovative crowd density estimation technology. 
            Our mission is to protect communities by providing intelligent monitoring solutions that enable proactive 
            crowd management and rapid emergency response.
          </p>
        </div>

        {/* Goals Section */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Core <span className="text-blue-600">Objectives</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Driving innovation in public safety through technology, research, and community partnership
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {goals.map((goal, index) => (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl border border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
              >
                <div className="inline-flex p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl text-white mb-6 group-hover:from-blue-600 group-hover:to-indigo-700 transition-all duration-300">
                  {goal.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{goal.title}</h3>
                <p className="text-gray-600 leading-relaxed">{goal.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Section */}
        <section className="mb-20 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Powered by <span className="text-blue-600">Advanced AI</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform combines computer vision, machine learning, and real-time analytics 
              to deliver unparalleled accuracy in crowd density estimation
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <Eye className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Computer Vision</h3>
              <p className="text-gray-600">Advanced image processing and object detection algorithms</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <Brain className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Machine Learning</h3>
              <p className="text-gray-600">Deep neural networks trained on extensive datasets</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <TrendingUp className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Analytics</h3>
              <p className="text-gray-600">Instant processing and intelligent alert systems</p>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-blue-600">Journey</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From research to global deployment - the evolution of our crowd monitoring platform
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-500 to-indigo-600"></div>
            
            <div className="space-y-12">
              {timeline.map((event, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                      <div className="text-blue-600 font-bold text-lg mb-2">{event.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative flex items-center justify-center">
                    <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-white">
          <Globe className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Building a Safer Tomorrow
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
            Our vision is to create a world where public spaces are inherently safer through intelligent monitoring 
            and proactive crowd management. We believe technology should serve humanity by protecting what matters most - 
            the safety and well-being of our communities.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;