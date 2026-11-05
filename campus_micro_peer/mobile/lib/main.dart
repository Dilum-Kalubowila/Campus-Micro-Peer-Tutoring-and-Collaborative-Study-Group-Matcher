
import 'package:flutter/material.dart';

void main() => runApp(const CampusPeerApp());

class CampusPeerApp extends StatelessWidget {
  const CampusPeerApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Campus Peer Learning',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
      home: const DashboardPage(),
    );
  }
}

class DashboardPage extends StatefulWidget {
  const DashboardPage({super.key});

  @override
  State<DashboardPage> createState() => _DashboardPageState();
}

class _DashboardPageState extends State<DashboardPage> {
  int currentSemester = 3;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Campus Peer Learning')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Text('Welcome to your learning community',
              style: Theme.of(context).textTheme.headlineSmall),
          const SizedBox(height: 8),
          Text('Current semester: Semester $currentSemester'),
          const SizedBox(height: 20),
          Text('Browse semesters',
              style: Theme.of(context).textTheme.titleLarge),
          const SizedBox(height: 12),
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemCount: 8,
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              crossAxisSpacing: 10,
              mainAxisSpacing: 10,
              childAspectRatio: 2.4,
            ),
            itemBuilder: (context, index) {
              final semester = index + 1;
              final selected = semester == currentSemester;
              return OutlinedButton(
                style: OutlinedButton.styleFrom(
                  backgroundColor: selected
                      ? Theme.of(context).colorScheme.primaryContainer
                      : null,
                ),
                onPressed: () => setState(() => currentSemester = semester),
                child: Text('Semester $semester${selected ? ' • Current' : ''}'),
              );
            },
          ),
          const SizedBox(height: 20),
          const FeatureCard(
            title: 'Learning Materials',
            description: 'Browse notes, past papers and learning videos.',
            icon: Icons.menu_book_outlined,
          ),
          const FeatureCard(
            title: 'Peer Tutoring',
            description: 'Request help or offer a tutoring session.',
            icon: Icons.people_outline,
          ),
          const FeatureCard(
            title: 'Study Groups',
            description: 'Find or create a collaborative study group.',
            icon: Icons.groups_outlined,
          ),
          const SizedBox(height: 12),
          const Text(
            'Sprint 1 starter screen. Semester permissions must be enforced by the backend.',
            style: TextStyle(color: Colors.grey),
          ),
        ],
      ),
    );
  }
}

class FeatureCard extends StatelessWidget {
  final String title;
  final String description;
  final IconData icon;

  const FeatureCard({
    super.key,
    required this.title,
    required this.description,
    required this.icon,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        leading: Icon(icon),
        title: Text(title),
        subtitle: Text(description),
        trailing: const Icon(Icons.chevron_right),
      ),
    );
  }
}
